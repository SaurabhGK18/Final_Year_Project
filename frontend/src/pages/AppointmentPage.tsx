import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import MainLayout from "@/components/layout/MainLayout";
import { 
  Building2, 
  Stethoscope, 
  User, 
  Calendar, 
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  MapPin
} from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";

// Types matching your backend structure
interface Doctor {
  id: string;
  name: string;
  speciality: string;
  hospital: string;
}

interface Hospital {
  id: string;
  name: string;
  city?: string;
  address?: string;
  distance?: number;
  latitude?: number;
  longitude?: number;
}

interface Speciality {
  id: string;
  name: string;
}

const AppointmentPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Form state
  const [formData, setFormData] = useState({
    hospital: "",
    speciality: "",
    doctor: "",
    date: "",
    timeSlot: ""
  });

  // Data from backend
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [specialities, setSpecialities] = useState<Speciality[]>([]);
  const [nearestHospitals, setNearestHospitals] = useState<Hospital[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [timeSlots, setTimeSlots] = useState<{ slot: string; available: boolean }[]>([]);

  // Load initial data
  useEffect(() => {
    fetchInitialData();
    getUserLocation();
  }, []);

  // Fetch doctors when hospital and speciality are selected
  useEffect(() => {
    if (formData.hospital && formData.speciality) {
      fetchDoctors();
    }
  }, [formData.hospital, formData.speciality]);

  const fetchInitialData = async () => {
    try {
      setIsLoadingData(true);
      const [hospitalsData, specialitiesData] = await Promise.all([
        api.getHospitals(),
        api.getSpecialities()
      ]);
      
      setHospitals(hospitalsData);
      setSpecialities(specialitiesData);
    } catch (error) {
      console.error('Error fetching initial data:', error);
      // Fallback to mock data for testing
      const mockHospitals: Hospital[] = [
        { id: 'cmooi8vxx0000c6fx88fx7t8c', name: 'Ruby Hall Clinic' },
        { id: 'cmooi8vxy0001c6fxrc6u3y2j', name: 'Sahyadri Hospital' },
        { id: 'cmooi8vxz0002c6fxk4j9qj2', name: 'Jehangir Hospital' },
        { id: 'cmooi8vx10003c6fxh4x8m5x', name: 'Deenanath Mangeshkar Hospital' },
        { id: 'cmooi8vx10004c6fx9hm7s3pg', name: 'Aditya Birla Memorial Hospital' },
        { id: 'cmooi8vx10005c6fxpiizt1ck', name: 'Noble Hospital' },
        { id: 'cmooi8vx10002c6fxzhsc0ia7t', name: 'Sancheti Hospital' },
        { id: 'cmooi8vx10001c6fxsqdlx2pz', name: 'Poona Hospital' },
        { id: 'cmooi8vx10007c6fx873vka42', name: 'KEM Hospital Pune' },
      ];
      setHospitals(mockHospitals);
      
      const mockSpecialities: Speciality[] = [
        { id: '1', name: 'Cardiology' },
        { id: '2', name: 'Neurology' },
        { id: '3', name: 'Orthopedics' },
        { id: '4', name: 'Pediatrics' },
        { id: '5', name: 'General Medicine' },
        { id: '6', name: 'Emergency Medicine' },
        { id: '7', name: 'Gynecology' },
        { id: '8', name: 'Oncology' },
        { id: '9', name: 'Dermatology' },
        { id: '10', name: 'ENT' },
      ];
      setSpecialities(mockSpecialities);
      
      setError('Using offline data - Backend unavailable');
    } finally {
      setIsLoadingData(false);
    }
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
          
          // Fetch nearest hospitals
          try {
            const nearestData = await api.getNearestHospitals(latitude, longitude);
            setNearestHospitals(nearestData.hospitals);
            
            // Auto-select nearest hospital
            if (nearestData.hospitals.length > 0 && !formData.hospital) {
              setFormData(prev => ({ ...prev, hospital: nearestData.hospitals[0].id }));
            }
          } catch (error) {
            console.error('Error fetching nearest hospitals:', error);
            // Set a default hospital if API fails
            if (hospitals.length > 0 && !formData.hospital) {
              setFormData(prev => ({ ...prev, hospital: hospitals[0].id }));
            }
          }
        },
        (error) => {
          console.error('Error getting user location:', error);
          // Set a default hospital if location denied
          if (hospitals.length > 0 && !formData.hospital) {
            setFormData(prev => ({ ...prev, hospital: hospitals[0].id }));
          }
        }
      );
    } else {
      // Set a default hospital if geolocation not supported
      if (hospitals.length > 0 && !formData.hospital) {
        setFormData(prev => ({ ...prev, hospital: hospitals[0].id }));
      }
    }
  };

  const fetchDoctors = async () => {
    try {
      const doctorsData = await api.getDoctors(formData.hospital, undefined, formData.speciality);
      setDoctors(doctorsData);
    } catch (error) {
      console.error('Error fetching doctors:', error);
      setDoctors([]);
    }
  };

  // Generate time slots when date is selected
  useEffect(() => {
    if (formData.date) {
      generateTimeSlots();
    }
  }, [formData.date]);

  const generateTimeSlots = () => {
    // This would check availability from your backend
    // Based on your queue calculation logic: 3 appointments per doctor per slot
    const slots = [
      { slot: "09:00 AM - 10:00 AM", available: true },
      { slot: "10:00 AM - 11:00 AM", available: true },
      { slot: "11:00 AM - 12:00 PM", available: false },
      { slot: "12:00 PM - 01:00 PM", available: true },
      { slot: "02:00 PM - 03:00 PM", available: true },
      { slot: "03:00 PM - 04:00 PM", available: true },
      { slot: "04:00 PM - 05:00 PM", available: false },
      { slot: "05:00 PM - 06:00 PM", available: true },
    ];
    setTimeSlots(slots);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError("");

    // This would call your backend API: POST /appointment
    try {
      // Example API call structure:
      // const response = await fetch('/appointment', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      // if (!response.ok) throw new Error('Booking failed');
      // const data = await response.json();
      
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Redirect to confirmation page
      navigate("/confirmation", { 
        state: { 
          ...formData,
          queueNumber: 7 // This would come from your backend calculate_queue_number()
        } 
      });
    } catch (err) {
      setError("Failed to book appointment. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const steps = [
    { number: 1, label: "Hospital & Speciality", icon: Building2 },
    { number: 2, label: "Doctor Selection", icon: User },
    { number: 3, label: "Date & Time", icon: Calendar },
    { number: 4, label: "Confirm", icon: CheckCircle2 },
  ];

  const canProceed = () => {
    switch (step) {
      case 1: return formData.hospital && formData.speciality;
      case 2: return formData.doctor;
      case 3: return formData.date && formData.timeSlot;
      default: return true;
    }
  };

  // Helper functions for Google Maps
  const getSelectedHospitalLocation = () => {
    const selectedHospital = hospitals.find(h => h.id === formData.hospital);
    
    // Try backend data first
    if (selectedHospital && selectedHospital.latitude && selectedHospital.longitude) {
      return {
        lat: selectedHospital.latitude,
        lng: selectedHospital.longitude
      };
    }
    
    // Fallback to mock coordinates for testing
    const mockCoordinates: { [key: string]: { lat: number; lng: number } } = {
      'cmooi8vxx0000c6fx88fx7t8c': { lat: 18.5362, lng: 73.8777 }, // Ruby Hall Clinic
      'cmooi8vxy0001c6fxrc6u3y2j': { lat: 18.5089, lng: 73.8077 }, // Sahyadri Hospital
      'cmooi8vxz0002c6fxk4j9qj2': { lat: 18.5286, lng: 73.8746 }, // Jehangir Hospital
      'cmooi8vx10003c6fxh4x8m5x': { lat: 18.5074, lng: 73.8077 }, // Deenanath Mangeshkar
      'cmooi8vx10004c6fx9hm7s3pg': { lat: 18.6298, lng: 73.7997 }, // Aditya Birla Memorial
      'cmooi8vx10005c6fxpiizt1ck': { lat: 18.4575, lng: 73.8847 }, // Noble Hospital
      'cmooi8vx10002c6fxzhsc0ia7t': { lat: 18.5204, lng: 73.8567 }, // Sancheti Hospital
      'cmooi8vx10001c6fxsqdlx2pz': { lat: 18.5314, lng: 73.8446 }, // Poona Hospital
      'cmooi8vx10007c6fx873vka42': { lat: 18.5281, lng: 73.8737 }, // KEM Hospital Pune
    };
    
    if (formData.hospital && mockCoordinates[formData.hospital]) {
      return mockCoordinates[formData.hospital];
    }
    
    return null;
  };

  const getSelectedHospitalName = () => {
    const selectedHospital = hospitals.find(h => h.id === formData.hospital);
    return selectedHospital?.name || '';
  };

  // Calculate distance using Haversine formula
  const calculateDistance = (loc1: { lat: number; lng: number }, loc2: { lat: number; lng: number }): number => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
    const dLon = (loc2.lng - loc1.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Open Google Maps with navigation
  const openGoogleMaps = () => {
    const hospitalLocation = getSelectedHospitalLocation();
    if (!userLocation || !hospitalLocation) return;

    const url = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${hospitalLocation.lat},${hospitalLocation.lng}&travelmode=driving`;
    window.open(url, "_blank");
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 md:mb-12 animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Book Appointment</h1>
            <p className="text-muted-foreground">Schedule your visit in a few simple steps</p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8 md:mb-12 animate-fade-in">
            <div className="flex justify-between relative">
              {/* Progress Line */}
              <div className="absolute top-6 left-0 right-0 h-1 bg-muted mx-8 md:mx-16">
                <div 
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${((step - 1) / 3) * 100}%` }}
                />
              </div>

              {steps.map((s) => (
                <div key={s.number} className="relative z-10 flex flex-col items-center gap-2">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300",
                    step >= s.number 
                      ? "bg-primary text-primary-foreground shadow-primary" 
                      : "bg-muted text-muted-foreground"
                  )}>
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className={cn(
                    "text-xs md:text-sm font-medium hidden sm:block",
                    step >= s.number ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Card */}
          <div className="card-premium p-6 md:p-10 animate-fade-in-up">
            {error && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10 text-destructive mb-6">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {/* Step 1: Hospital & Speciality */}
            {step === 1 && (
              <div className="space-y-6">
                {isLoadingData ? (
                  <div className="text-center py-8">
                    <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading hospitals...</p>
                  </div>
                ) : (
                  <>
                    {/* Nearest Hospitals */}
                    {nearestHospitals.length > 0 && (
                      <div className="form-group">
                        <label className="form-label flex items-center gap-2 mb-3">
                          <MapPin className="w-4 h-4 text-primary" />
                          Nearest Hospitals
                          <span className="text-xs text-muted-foreground">(Based on your location)</span>
                        </label>
                        <div className="grid gap-2 mb-4">
                          {nearestHospitals.slice(0, 3).map((hospital) => (
                            <button
                              key={hospital.id}
                              onClick={() => setFormData({ ...formData, hospital: hospital.id, doctor: "" })}
                              className={cn(
                                "p-3 rounded-xl border text-left transition-all",
                                formData.hospital === hospital.id
                                  ? "border-primary bg-primary/5"
                                  : "border-border hover:border-primary/50 hover:bg-muted/50"
                              )}
                            >
                              <div className="font-medium">{hospital.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {hospital.distance} km away
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="form-group">
                      <label className="form-label flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-primary" />
                        Select Hospital
                      </label>
                      <Select
                        value={formData.hospital}
                        onValueChange={(value) => setFormData({ ...formData, hospital: value, doctor: "" })}
                      >
                        <SelectTrigger className="h-12 rounded-xl">
                          <SelectValue placeholder="Choose a hospital" />
                        </SelectTrigger>
                        <SelectContent>
                          {hospitals.map((h) => (
                            <SelectItem key={h.id} value={h.id}>
                              {h.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label className="form-label flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-primary" />
                    Select Speciality
                  </label>
                  <Select
                    value={formData.speciality}
                    onValueChange={(value) => setFormData({ ...formData, speciality: value, doctor: "" })}
                  >
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Choose a speciality" />
                    </SelectTrigger>
                    <SelectContent>
                      {specialities.map((s) => (
                        <SelectItem key={s.id} value={s.name}>
                          {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Google Maps Navigation */}
                {formData.hospital && (
                  <div className="form-group">
                    <label className="form-label flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-primary" />
                      Hospital Location
                    </label>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-gray-900">{getSelectedHospitalName()}</h4>
                          {userLocation && getSelectedHospitalLocation() && (
                            <p className="text-sm text-gray-600 mt-1">
                              Distance: {calculateDistance(userLocation, getSelectedHospitalLocation()).toFixed(2)} km
                            </p>
                          )}
                        </div>
                        {userLocation && getSelectedHospitalLocation() ? (
                          <Button
                            onClick={openGoogleMaps}
                            className="flex items-center gap-2"
                            variant="outline"
                          >
                            <MapPin className="w-4 h-4" />
                            Open in Google Maps
                          </Button>
                        ) : (
                          <div className="text-sm text-gray-500">
                            {!userLocation ? "Location access denied" : "Hospital coordinates unavailable"}
                          </div>
                        )}
                      </div>
                      {!userLocation && (
                        <p className="text-xs text-gray-500 mb-2">
                          Allow location access to see distance and get navigation directions
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Doctor Selection */}
            {step === 2 && (
              <div className="space-y-4">
                <label className="form-label flex items-center gap-2 mb-4">
                  <User className="w-4 h-4 text-primary" />
                  Select Doctor
                </label>
                <div className="grid gap-4">
                  {doctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      onClick={() => setFormData({ ...formData, doctor: doctor.name })}
                      className={cn(
                        "doctor-card cursor-pointer",
                        formData.doctor === doctor.name && "border-primary bg-primary/5"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                          <User className="w-7 h-7 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold">{doctor.name}</p>
                          <p className="text-sm text-muted-foreground">{doctor.speciality}</p>
                        </div>
                        {formData.doctor === doctor.name && (
                          <CheckCircle2 className="w-6 h-6 text-primary" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Date & Time */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="form-group">
                  <label className="form-label flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Select Date
                  </label>
                  <Input
                    type="date"
                    min={getMinDate()}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value, timeSlot: "" })}
                    className="h-12 rounded-xl"
                  />
                </div>

                {formData.date && (
                  <div className="form-group">
                    <label className="form-label flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      Select Time Slot
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.slot}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setFormData({ ...formData, timeSlot: slot.slot })}
                          className={cn(
                            "time-slot",
                            formData.timeSlot === slot.slot && "selected",
                            !slot.available && "disabled"
                          )}
                        >
                          {slot.slot}
                          {!slot.available && (
                            <span className="block text-xs mt-1">Full</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">Confirm Your Appointment</h2>
                  <p className="text-muted-foreground mt-1">Please review your booking details</p>
                </div>

                <div className="space-y-4 p-6 rounded-2xl bg-muted">
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Hospital</span>
                    <span className="font-medium">{formData.hospital}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Speciality</span>
                    <span className="font-medium">{formData.speciality}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Doctor</span>
                    <span className="font-medium">{formData.doctor}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">
                      {new Date(formData.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-muted-foreground">Time Slot</span>
                    <span className="font-medium text-primary">{formData.timeSlot}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>

              {step < 4 ? (
                <Button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                  className="gap-2"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="gap-2"
                >
                  {isLoading ? "Booking..." : "Confirm Booking"}
                  {!isLoading && <CheckCircle2 className="w-4 h-4" />}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AppointmentPage;
