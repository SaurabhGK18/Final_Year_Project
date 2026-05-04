import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getAmbulances = async (req: Request, res: Response) => {
  try {
    const { status, hospitalId } = req.query;
    
    let whereClause: any = {};
    if (status) {
      whereClause.status = String(status);
    }
    if (hospitalId) {
      whereClause.hospitalId = String(hospitalId);
    }

    const ambulances = await prisma.ambulance.findMany({
      where: whereClause,
      include: {
        hospital: {
          select: { name: true }
        }
      },
      orderBy: { hospital: { name: 'asc' } }
    });

    const formattedData = ambulances.map(ambulance => ({
      id: ambulance.id,
      hospital: ambulance.hospital.name,
      driverName: ambulance.driverName,
      phone: ambulance.phone,
      status: ambulance.status,
      location: ambulance.location,
      createdAt: ambulance.createdAt
    }));

    res.json(formattedData);
  } catch (error) {
    console.error('Get ambulances error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const requestAmbulance = async (req: Request, res: Response) => {
  try {
    const { hospitalId } = req.body;

    if (!hospitalId) {
      return res.status(400).json({ error: 'Hospital ID is required' });
    }

    // Find first available ambulance for the hospital
    const ambulance = await prisma.ambulance.findFirst({
      where: {
        hospitalId,
        status: 'AVAILABLE'
      },
      include: {
        hospital: {
          select: { name: true }
        }
      }
    });

    if (!ambulance) {
      return res.status(404).json({ error: 'No available ambulances found for this hospital' });
    }

    // Update ambulance status to BUSY
    const updatedAmbulance = await prisma.ambulance.update({
      where: { id: ambulance.id },
      data: { status: 'BUSY' },
      include: {
        hospital: {
          select: { name: true }
        }
      }
    });

    res.json({
      message: 'Ambulance assigned successfully',
      data: {
        id: updatedAmbulance.id,
        hospital: updatedAmbulance.hospital.name,
        driverName: updatedAmbulance.driverName,
        phone: updatedAmbulance.phone,
        location: updatedAmbulance.location,
        status: updatedAmbulance.status
      }
    });
  } catch (error) {
    console.error('Request ambulance error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateAmbulanceStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !['AVAILABLE', 'BUSY'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status. Must be AVAILABLE or BUSY' });
    }

    const ambulance = await prisma.ambulance.findUnique({
      where: { id: String(id) }
    });

    if (!ambulance) {
      return res.status(404).json({ error: 'Ambulance not found' });
    }

    const updatedAmbulance = await prisma.ambulance.update({
      where: { id: String(id) },
      data: { status },
      include: {
        hospital: {
          select: { name: true }
        }
      }
    });

    res.json({
      message: 'Ambulance status updated successfully',
      data: {
        id: updatedAmbulance.id,
        hospital: updatedAmbulance.hospital.name,
        driverName: updatedAmbulance.driverName,
        phone: updatedAmbulance.phone,
        status: updatedAmbulance.status,
        location: updatedAmbulance.location
      }
    });
  } catch (error) {
    console.error('Update ambulance status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
