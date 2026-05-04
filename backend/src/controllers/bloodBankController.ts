import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getBloodStock = async (req: Request, res: Response) => {
  try {
    const { bloodGroup } = req.query;
    
    let bloodStocks;
    if (bloodGroup) {
      bloodStocks = await prisma.bloodStock.findMany({
        where: { bloodGroup: String(bloodGroup) },
        include: {
          hospital: {
            select: { name: true }
          }
        },
        orderBy: { hospital: { name: 'asc' } }
      });
    } else {
      bloodStocks = await prisma.bloodStock.findMany({
        include: {
          hospital: {
            select: { name: true }
          }
        },
        orderBy: [
          { hospital: { name: 'asc' } },
          { bloodGroup: 'asc' }
        ]
      });
    }

    const formattedData = bloodStocks.map(stock => ({
      hospital: stock.hospital.name,
      bloodGroup: stock.bloodGroup,
      unitsAvailable: stock.unitsAvailable,
      lastUpdated: stock.lastUpdated,
      warning: stock.unitsAvailable < 5
    }));

    res.json(formattedData);
  } catch (error) {
    console.error('Get blood stock error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateBloodStock = async (req: Request, res: Response) => {
  try {
    const { hospitalId, bloodGroup, unitsAvailable } = req.body;

    if (!hospitalId || !bloodGroup || unitsAvailable === undefined) {
      return res.status(400).json({ error: 'Missing required fields: hospitalId, bloodGroup, unitsAvailable' });
    }

    if (unitsAvailable < 0) {
      return res.status(400).json({ error: 'Units available cannot be negative' });
    }

    const bloodStock = await prisma.bloodStock.upsert({
      where: {
        hospitalId_bloodGroup: {
          hospitalId,
          bloodGroup
        }
      },
      update: {
        unitsAvailable,
        lastUpdated: new Date()
      },
      create: {
        hospitalId,
        bloodGroup,
        unitsAvailable
      }
    });

    res.json({
      message: 'Blood stock updated successfully',
      data: {
        hospitalId: bloodStock.hospitalId,
        bloodGroup: bloodStock.bloodGroup,
        unitsAvailable: bloodStock.unitsAvailable,
        lastUpdated: bloodStock.lastUpdated
      }
    });
  } catch (error) {
    console.error('Update blood stock error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
