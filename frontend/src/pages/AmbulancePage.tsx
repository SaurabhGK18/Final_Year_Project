import React, { useState, useEffect } from 'react';
import { api, Ambulance } from '../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { AlertTriangle, RefreshCw, Phone, MapPin, User } from 'lucide-react';

const AmbulancePage: React.FC = () => {
  const [ambulances, setAmbulances] = useState<Ambulance[]>([]);
  const [filteredAmbulances, setFilteredAmbulances] = useState<Ambulance[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedHospital, setSelectedHospital] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [requestDialogOpen, setRequestDialogOpen] = useState<boolean>(false);
  const [selectedHospitalForRequest, setSelectedHospitalForRequest] = useState<string>('');
  const [assignedAmbulance, setAssignedAmbulance] = useState<Ambulance | null>(null);

  const hospitals = [
    'Ruby Hall Clinic',
    'Sahyadri Hospital', 
    'Jehangir Hospital',
    'Aditya Birla Memorial Hospital',
    'Deenanath Mangeshkar Hospital',
    'Columbia Asia Hospital Pune',
    'Noble Hospital',
    'Sancheti Hospital',
    'Poona Hospital',
    'KEM Hospital Pune'
  ];

  useEffect(() => {
    fetchAmbulances();
  }, []);

  useEffect(() => {
    filterAmbulances();
  }, [ambulances, selectedStatus, selectedHospital]);

  const fetchAmbulances = async () => {
    try {
      setLoading(true);
      const data = await api.getAmbulances();
      setAmbulances(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch ambulance data');
      console.error('Error fetching ambulances:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterAmbulances = () => {
    let filtered = ambulances;

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(ambulance => ambulance.status === selectedStatus);
    }

    if (selectedHospital !== 'all') {
      filtered = filtered.filter(ambulance => ambulance.hospital === selectedHospital);
    }

    setFilteredAmbulances(filtered);
  };

  const handleRequestAmbulance = async () => {
    try {
      // Find hospital ID (for demo, we'll use hospital name as ID)
      const hospitalId = selectedHospitalForRequest;
      const response = await api.requestAmbulance(hospitalId);
      setAssignedAmbulance(response.data);
      await fetchAmbulances(); // Refresh the list
      setRequestDialogOpen(false);
    } catch (err) {
      setError('Failed to request ambulance: ' + (err as Error).message);
      console.error('Error requesting ambulance:', err);
    }
  };

  const getAvailableAmbulances = () => {
    return ambulances.filter(ambulance => ambulance.status === 'AVAILABLE');
  };

  const getStatusColor = (status: string) => {
    return status === 'AVAILABLE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getStatusIcon = (status: string) => {
    return status === 'AVAILABLE' ? '🟢' : '🔴';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading ambulance data...</span>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <span className="text-3xl mr-3">🚑</span>
          <h1 className="text-3xl font-bold">Ambulance Management</h1>
        </div>
        <div className="flex gap-4">
          <Dialog open={requestDialogOpen} onOpenChange={setRequestDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                🚑 Call Ambulance
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Request Ambulance</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Select Hospital</label>
                  <Select value={selectedHospitalForRequest} onValueChange={setSelectedHospitalForRequest}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a hospital" />
                    </SelectTrigger>
                    <SelectContent>
                      {hospitals.map(hospital => (
                        <SelectItem key={hospital} value={hospital}>{hospital}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button 
                  onClick={handleRequestAmbulance} 
                  className="w-full bg-red-600 hover:bg-red-700"
                  disabled={!selectedHospitalForRequest}
                >
                  Request Ambulance
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button onClick={fetchAmbulances} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {assignedAmbulance && (
        <Alert className="mb-6 border-green-200 bg-green-50">
          <span className="text-green-600">🚑</span>
          <AlertDescription className="text-green-800">
            <strong>Ambulance Assigned Successfully!</strong><br />
            Driver: {assignedAmbulance.driverName} | Phone: {assignedAmbulance.phone} | Location: {assignedAmbulance.location}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Available</span>
            </div>
            <div className="text-2xl font-bold text-green-600">{getAvailableAmbulances().length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Busy</span>
            </div>
            <div className="text-2xl font-bold text-red-600">{ambulances.length - getAvailableAmbulances().length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Total</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">{ambulances.length}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-2">Filter by Status</label>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="AVAILABLE">Available</SelectItem>
              <SelectItem value="BUSY">Busy</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Filter by Hospital</label>
          <Select value={selectedHospital} onValueChange={setSelectedHospital}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Hospitals</SelectItem>
              {hospitals.map(hospital => (
                <SelectItem key={hospital} value={hospital}>{hospital}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ambulance Fleet</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAmbulances.map((ambulance) => (
              <Card key={ambulance.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">{getStatusIcon(ambulance.status)}</span>
                      <Badge className={getStatusColor(ambulance.status)}>
                        {ambulance.status}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <User className="h-4 w-4 mr-2 text-gray-500" />
                      <span className="font-medium">{ambulance.driverName}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 mr-2 text-gray-500" />
                      <span>{ambulance.phone}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                      <span className="truncate">{ambulance.location}</span>
                    </div>
                    <div className="text-xs text-gray-500 pt-1">
                      Hospital: {ambulance.hospital}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredAmbulances.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No ambulance data available for the selected filters.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AmbulancePage;
