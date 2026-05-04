import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { AppointmentRequest, AppointmentResponse, DashboardStats } from '../types';
import { hashPassword } from '../utils/auth';
import { prisma } from '../prisma';

const UI_TO_DB_STATUS: Record<string, string> = {
  pending: 'SCHEDULED',
  'in-progress': 'IN_PROGRESS',
  completed: 'COMPLETED',
  cancelled: 'CANCELLED',
};

const DB_TO_UI_STATUS: Record<string, string> = {
  SCHEDULED: 'pending',
  CONFIRMED: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'cancelled',
};

function getDayStart(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  d.setHours(0, 0, 0, 0);
  return d;
}

export const createAppointment = async (req: Request, res: Response) => {
  try {
    const { hospital, speciality, doctor, date, timeSlot }: AppointmentRequest = req.body;
    
    // Get or create default patient user
    let user = await prisma.user.findUnique({
      where: { email: 'patient@mediqueu.com' },
    });
    
    if (!user) {
      user = await prisma.user.create({
        data: {
          name: 'John Doe',
          email: 'patient@mediqueu.com',
          phone: '+1234567894',
          password: await hashPassword('patient123'),
          role: 'PATIENT',
        },
      });
    }
    
    const userId = user.id;

    // Get hospital and speciality IDs
    const hospitalRecord = await prisma.hospital.findUnique({
      where: { name: hospital },
    });

    const specialityRecord = await prisma.speciality.findUnique({
      where: { name: speciality },
    });

    if (!hospitalRecord || !specialityRecord) {
      return res.status(400).json({ error: 'Invalid hospital or speciality' });
    }

    const dayStart = getDayStart(date);
    if (!dayStart) {
      return res.status(400).json({ error: 'Invalid date format' });
    }

    // Atomically reserve slot + create appointment.
    const appointment = await prisma.$transaction(async (tx) => {
      const slot = await tx.timeSlot.upsert({
        where: {
          doctorId_date_time: {
            doctorId: doctor,
            date: dayStart,
            time: timeSlot,
          },
        },
        update: {},
        create: {
          doctorId: doctor,
          date: dayStart,
          time: timeSlot,
          isAvailable: true,
        },
        select: { id: true, isAvailable: true },
      });

      if (!slot.isAvailable) {
        throw new Error('Selected slot is no longer available');
      }

      // Queue number per-doctor per-day
      const lastAppointment = await tx.appointment.findFirst({
        where: {
          doctorId: doctor,
          date: dayStart,
        },
        orderBy: { queueNumber: 'desc' },
        select: { queueNumber: true },
      });
      const queueNumber = lastAppointment ? lastAppointment.queueNumber + 1 : 1;

      const created = await tx.appointment.create({
        data: {
          userId,
          doctorId: doctor,
          hospitalId: hospitalRecord.id,
          specialityId: specialityRecord.id,
          date: dayStart,
          time: timeSlot,
          queueNumber,
          status: 'SCHEDULED',
        },
        include: {
          doctor: {
            include: {
              user: { select: { name: true } },
              hospital: { select: { name: true } },
              speciality: { select: { name: true } },
            },
          },
        },
      });

      await tx.timeSlot.update({
        where: { id: slot.id },
        data: { isAvailable: false, appointmentId: created.id },
      });

      return created;
    });

    const response: AppointmentResponse = {
      id: appointment.id,
      hospital: appointment.doctor.hospital.name,
      doctor: appointment.doctor.user.name,
      speciality: appointment.doctor.speciality.name,
      date: appointment.date.toISOString().split('T')[0],
      timeSlot: appointment.time,
      queueNumber: appointment.queueNumber,
      status: appointment.status,
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Create appointment error:', error);
    const message = error instanceof Error ? error.message : 'Internal server error';
    if (message.includes('no longer available')) {
      return res.status(409).json({ error: message });
    }
    res.status(500).json({ error: message });
  }
};

export const getUserAppointments = async (req: Request, res: Response) => {
  try {
    // Get the default patient user
    const user = await prisma.user.findUnique({
      where: { email: 'patient@mediqueu.com' },
    });
    
    if (!user) {
      return res.json([]); // Return empty if no user exists
    }
    
    const userId = user.id;

    const appointments = await prisma.appointment.findMany({
      where: {
        userId,
      },
      include: {
        doctor: {
          include: {
            user: {
              select: {
                name: true,
              },
            },
            hospital: {
              select: {
                name: true,
              },
            },
            speciality: {
              select: {
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    });

    const response: AppointmentResponse[] = appointments.map((appointment: any) => ({
      id: appointment.id,
      hospital: appointment.doctor.hospital.name,
      doctor: appointment.doctor.user.name,
      speciality: appointment.doctor.speciality.name,
      date: appointment.date.toISOString().split('T')[0],
      timeSlot: appointment.time,
      queueNumber: appointment.queueNumber,
      status: appointment.status,
    }));

    res.json(response);
  } catch (error) {
    console.error('Get user appointments error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAdminDashboard = async (req: Request, res: Response) => {
  try {
    const appointments = await prisma.appointment.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
        doctor: {
          include: {
            user: {
              select: {
                name: true,
              },
            },
            hospital: {
              select: {
                name: true,
              },
            },
            speciality: {
              select: {
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    });

    const totalAppointments = await prisma.appointment.count();
    const todayAppointments = await prisma.appointment.count({
      where: {
        date: new Date(),
      },
    });
    const activePatients = await prisma.user.count({
      where: {
        role: 'PATIENT',
      },
    });

    const stats: DashboardStats = {
      totalAppointments,
      todayAppointments,
      activePatients,
      avgWaitTime: '15 mins',
    };

    const normalizedAppointments = appointments.map((apt: any) => ({
      id: apt.id,
      patientName: apt.user?.name ?? '',
      patientEmail: apt.user?.email ?? '',
      hospital: apt.doctor?.hospital?.name ?? '',
      doctor: apt.doctor?.user?.name ?? '',
      speciality: apt.doctor?.speciality?.name ?? '',
      date: apt.date.toISOString().split('T')[0],
      timeSlot: apt.time,
      queueNumber: apt.queueNumber,
      status: DB_TO_UI_STATUS[String(apt.status)] ?? 'pending',
    }));

    res.json({ appointments: normalizedAppointments, stats });
  } catch (error) {
    console.error('Get admin dashboard error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateAppointmentStatus = async (req: Request, res: Response) => {
  try {
    const { appointmentId } = req.params;
    const { status } = req.body;
    const dbStatus = UI_TO_DB_STATUS[String(status)] ?? String(status);

    const appointment = await prisma.appointment.update({
      where: {
        id: appointmentId as string,
      },
      data: {
        status: dbStatus,
      },
    });

    res.json(appointment);
  } catch (error) {
    console.error('Update appointment status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getDoctorDashboard = async (req: Request, res: Response) => {
  try {
    // Get the first available doctor
    const doctor = await prisma.doctor.findFirst({
      include: {
        user: {
          select: {
            name: true,
          },
        },
        hospital: {
          select: {
            name: true,
          },
        },
        speciality: {
          select: {
            name: true,
          },
        },
      },
    });

    if (!doctor) {
      return res.status(404).json({ error: 'Doctor profile not found' });
    }

    const appointments = await prisma.appointment.findMany({
      where: {
        doctorId: doctor.id,
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
        doctor: {
          include: {
            user: {
              select: {
                name: true,
              },
            },
            hospital: {
              select: {
                name: true,
              },
            },
            speciality: {
              select: {
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    });

    const totalAppointments = await prisma.appointment.count({
      where: {
        doctorId: doctor.id,
      },
    });
    const todayAppointments = await prisma.appointment.count({
      where: {
        doctorId: doctor.id,
        date: new Date(),
      },
    });
    const activePatients = await prisma.appointment.groupBy({
      by: ['userId'],
      where: {
        doctorId: doctor.id,
      },
    });

    const stats: DashboardStats = {
      totalAppointments,
      todayAppointments,
      activePatients: activePatients.length,
      avgWaitTime: '15 mins',
    };

    const normalizedAppointments = appointments.map((apt: any) => ({
      id: apt.id,
      patientName: apt.user?.name ?? '',
      patientEmail: apt.user?.email ?? '',
      date: apt.date.toISOString().split('T')[0],
      timeSlot: apt.time,
      queueNumber: apt.queueNumber,
      status: DB_TO_UI_STATUS[String(apt.status)] ?? 'pending',
    }));

    res.json({ appointments: normalizedAppointments, stats });
  } catch (error) {
    console.error('Get doctor dashboard error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
