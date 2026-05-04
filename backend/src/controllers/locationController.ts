import { Request, Response } from 'express';
import { prisma } from '../prisma';

// Haversine formula to calculate distance between two points
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in km
}

export const getNearestHospitals = async (req: Request, res: Response) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    const userLat = parseFloat(String(lat));
    const userLng = parseFloat(String(lng));

    if (isNaN(userLat) || isNaN(userLng)) {
      return res.status(400).json({ error: 'Invalid latitude or longitude values' });
    }

    // Get all hospitals with coordinates
    const hospitals = await prisma.hospital.findMany({
      where: {
        latitude: { not: null },
        longitude: { not: null }
      },
      select: {
        id: true,
        name: true,
        city: true,
        address: true,
        phone: true,
        latitude: true,
        longitude: true
      }
    });

    // Calculate distance for each hospital and sort
    const hospitalsWithDistance = hospitals
      .map(hospital => {
        if (!hospital.latitude || !hospital.longitude) {
          return null;
        }
        
        const distance = calculateDistance(userLat, userLng, hospital.latitude, hospital.longitude);
        return {
          ...hospital,
          distance: Math.round(distance * 10) / 10 // Round to 1 decimal place
        };
      })
      .filter((hospital): hospital is typeof hospital & { distance: number } => hospital !== null)
      .sort((a, b) => a.distance - b.distance);

    // Limit to nearest 10 hospitals
    const nearestHospitals = hospitalsWithDistance.slice(0, 10);

    res.json({
      userLocation: { lat: userLat, lng: userLng },
      hospitals: nearestHospitals
    });
  } catch (error) {
    console.error('Get nearest hospitals error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getHospitalCoordinates = async (req: Request, res: Response) => {
  try {
    const hospitals = await prisma.hospital.findMany({
      where: {
        latitude: { not: null },
        longitude: { not: null }
      },
      select: {
        id: true,
        name: true,
        latitude: true,
        longitude: true
      }
    });

    res.json(hospitals);
  } catch (error) {
    console.error('Get hospital coordinates error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
