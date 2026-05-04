import { useLocation, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MainLayout from "@/components/layout/MainLayout";
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Building2, 
  User,
  Download,
  ArrowRight,
  Share2
} from "lucide-react";
import { useEffect } from "react";

interface ConfirmationState {
  hospital: string;
  speciality: string;
  doctor: string;
  date: string;
  timeSlot: string;
  queueNumber: number;
}

const ConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state as ConfirmationState | null;

  useEffect(() => {
    if (!bookingData) {
      navigate("/appointment");
    }
  }, [bookingData, navigate]);

  if (!bookingData) {
    return null;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-2xl mx-auto">
          {/* Success Animation */}
          <div className="text-center mb-8 animate-scale-in">
            <div className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
              <CheckCircle2 className="w-12 h-12 text-success" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-success mb-3">
              Booking Confirmed!
            </h1>
            <p className="text-muted-foreground text-lg">
              Your appointment has been successfully scheduled
            </p>
          </div>

          {/* Queue Number Card */}
          <div className="card-premium p-8 mb-6 text-center animate-fade-in-up">
            <p className="text-muted-foreground mb-2">Your Queue Number</p>
            <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center mx-auto mb-4 shadow-primary">
              <span className="text-5xl font-bold text-primary-foreground">
                {String(bookingData.queueNumber).padStart(2, '0')}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Please arrive 15 minutes before your scheduled time
            </p>
          </div>

          {/* Booking Details Card */}
          <div className="card-premium p-6 md:p-8 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <h2 className="text-xl font-semibold mb-6">Appointment Details</h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-muted">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Hospital</p>
                  <p className="font-semibold">{bookingData.hospital}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-muted">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Doctor</p>
                  <p className="font-semibold">{bookingData.doctor}</p>
                  <p className="text-sm text-muted-foreground">{bookingData.speciality}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-muted">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-semibold">{formatDate(bookingData.date)}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/10">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time Slot</p>
                  <p className="font-semibold text-primary">{bookingData.timeSlot}</p>
                </div>
              </div>
            </div>

            <div className="divider" />

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="flex-1 gap-2">
                <Download className="w-4 h-4" />
                Download Receipt
              </Button>
              <Button variant="outline" className="flex-1 gap-2">
                <Share2 className="w-4 h-4" />
                Share Details
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <Link to="/user_app" className="flex-1">
              <Button variant="outline" className="w-full gap-2">
                View All Appointments
              </Button>
            </Link>
            <Link to="/appointment" className="flex-1">
              <Button className="w-full gap-2">
                Book Another
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ConfirmationPage;
