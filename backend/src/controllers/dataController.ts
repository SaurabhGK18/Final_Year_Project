import { Request, Response } from 'express';
import { Hospital, Speciality, Doctor, TimeSlot } from '../types';
import { prisma } from '../prisma';

const DEFAULT_TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
];

function getDayRange(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) {
    return null;
  }
  const start = new Date(d);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start, end };
}

export const getHospitals = async (req: Request, res: Response) => {
  try {
    console.log('🏥 Fetching hospitals...');
    const hospitals = await prisma.hospital.findMany({
      select: {
        id: true,
        name: true,
        city: true,
        address: true,
        latitude: true,
        longitude: true,
      },
    });

    console.log(`✅ Found ${hospitals.length} hospitals`);
    console.log('📍 Sample hospital:', hospitals[0]);
    res.json(hospitals as Hospital[]);
  } catch (error) {
    console.error('❌ Get hospitals error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getSpecialities = async (req: Request, res: Response) => {
  try {
    const specialities = await prisma.speciality.findMany({
      select: {
        id: true,
        name: true,
      },
    });

    res.json(specialities as Speciality[]);
  } catch (error) {
    console.error('Get specialities error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getDoctors = async (req: Request, res: Response) => {
  try {
    const { hospital, speciality } = req.query;

    // Build where condition dynamically
    const whereCondition: any = {
      available: true,
    };

    if (hospital) {
      whereCondition.hospital = {
        name: hospital as string,
      };
    }

    if (speciality) {
      whereCondition.speciality = {
        name: speciality as string,
      };
    }

    const doctors = await prisma.doctor.findMany({
      where: whereCondition,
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

    const response: Doctor[] = doctors.map((doctor: any) => ({
      id: doctor.id,
      name: doctor.user.name,
      speciality: doctor.speciality.name,
      hospital: doctor.hospital.name,
    }));

    res.json(response);
  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTimeSlots = async (req: Request, res: Response) => {
  try {
    const { doctor, date } = req.query;

    const doctorId = String(doctor || '');
    const dateStr = String(date || '');
    if (!doctorId || !dateStr) {
      return res.status(400).json({ error: 'Missing doctor or date query parameter' });
    }

    const range = getDayRange(dateStr);
    if (!range) {
      return res.status(400).json({ error: 'Invalid date format' });
    }

    // Ensure slots exist for the day (no randomness, consistent UX)
    const existingCount = await prisma.timeSlot.count({
      where: {
        doctorId,
        date: { gte: range.start, lt: range.end },
      },
    });

    if (existingCount === 0) {
      await prisma.timeSlot.createMany({
        data: DEFAULT_TIME_SLOTS.map((time) => ({
          doctorId,
          date: range.start,
          time,
          isAvailable: true,
        })),
      });
    }

    const timeSlots = await prisma.timeSlot.findMany({
      where: {
        doctorId,
        date: { gte: range.start, lt: range.end },
      },
      select: { time: true, isAvailable: true },
      orderBy: { time: 'asc' },
    });

    res.json(
      timeSlots.map((slot) => ({
        slot: slot.time,
        available: slot.isAvailable,
      })) satisfies TimeSlot[]
    );
  } catch (error) {
    console.error('Get time slots error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
