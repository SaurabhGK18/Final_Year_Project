import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MainLayout from "@/components/layout/MainLayout";
import { 
  Calendar, 
  Clock, 
  Building2, 
  User,
  Plus,
  Filter,
  Search,
  CheckCircle2,
  XCircle,
  Clock4
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Appointment {
  id: string;
  hospital: string;
  doctor: string;
  speciality: string;
  date: string;
  timeSlot: string;
  queueNumber: number;
  status: "upcoming" | "completed" | "cancelled";
}

const UserAppointmentsPage = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<"all" | "upcoming" | "completed" | "cancelled">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    // This would call your backend API: GET /user_app
    // Example:
    // const response = await fetch('/user_app');
    // const data = await response.json();
    // setAppointments(data);

    // Mock data for UI demo
    setTimeout(() => {
      setAppointments([
        {
          id: "1",
          hospital: "Apollo Hospital",
          doctor: "Dr. Priya Sharma",
          speciality: "Cardiology",
          date: "2024-01-15",
          timeSlot: "10:00 AM - 11:00 AM",
          queueNumber: 7,
          status: "upcoming"
        },
        {
          id: "2",
          hospital: "AIIMS Delhi",
          doctor: "Dr. Rahul Verma",
          speciality: "General Medicine",
          date: "2024-01-10",
          timeSlot: "02:00 PM - 03:00 PM",
          queueNumber: 12,
          status: "completed"
        },
        {
          id: "3",
          hospital: "Fortis Healthcare",
          doctor: "Dr. Anita Desai",
          speciality: "Orthopedics",
          date: "2024-01-08",
          timeSlot: "11:00 AM - 12:00 PM",
          queueNumber: 3,
          status: "cancelled"
        },
      ]);
      setIsLoading(false);
    }, 1000);
  };

  const filteredAppointments = appointments.filter(apt => {
    const matchesFilter = filter === "all" || apt.status === filter;
    const matchesSearch = apt.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         apt.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         apt.speciality.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusConfig = (status: Appointment["status"]) => {
    switch (status) {
      case "upcoming":
        return { 
          label: "Upcoming", 
          icon: Clock4, 
          className: "badge-primary" 
        };
      case "completed":
        return { 
          label: "Completed", 
          icon: CheckCircle2, 
          className: "badge-success" 
        };
      case "cancelled":
        return { 
          label: "Cancelled", 
          icon: XCircle, 
          className: "bg-destructive/10 text-destructive border border-destructive/20" 
        };
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold">My Appointments</h1>
            <p className="text-muted-foreground mt-1">Manage and track your hospital visits</p>
          </div>
          <Link to="/appointment">
            <Button className="gap-2 animate-fade-in">
              <Plus className="w-4 h-4" />
              Book New Appointment
            </Button>
          </Link>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 animate-fade-in-up">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by doctor, hospital, or speciality..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 rounded-xl"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {(["all", "upcoming", "completed", "cancelled"] as const).map((f) => (
              <Button
                key={f}
                variant={filter === f ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(f)}
                className="capitalize whitespace-nowrap"
              >
                {f}
              </Button>
            ))}
          </div>
        </div>

        {/* Appointments List */}
        {isLoading ? (
          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card-premium p-6 animate-pulse">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-muted rounded-xl" />
                  <div className="flex-1 space-y-3">
                    <div className="h-4 bg-muted rounded w-1/3" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                    <div className="h-3 bg-muted rounded w-1/4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="card-premium p-12 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Appointments Found</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery || filter !== "all" 
                ? "Try adjusting your filters or search query"
                : "You haven't booked any appointments yet"}
            </p>
            <Link to="/appointment">
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Book Your First Appointment
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredAppointments.map((apt, index) => {
              const statusConfig = getStatusConfig(apt.status);
              return (
                <div 
                  key={apt.id} 
                  className="card-premium p-6 animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Queue Number */}
                    <div className="flex-shrink-0">
                      <div className={cn(
                        "w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-2xl",
                        apt.status === "upcoming" 
                          ? "bg-primary text-primary-foreground" 
                          : "bg-muted text-muted-foreground"
                      )}>
                        {String(apt.queueNumber).padStart(2, '0')}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-semibold">{apt.doctor}</h3>
                        <span className={cn(
                          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium",
                          statusConfig.className
                        )}>
                          <statusConfig.icon className="w-3.5 h-3.5" />
                          {statusConfig.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Building2 className="w-4 h-4" />
                          {apt.hospital}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <User className="w-4 h-4" />
                          {apt.speciality}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-primary" />
                          {formatDate(apt.date)}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-primary" />
                          {apt.timeSlot}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    {apt.status === "upcoming" && (
                      <div className="flex gap-2 md:flex-col">
                        <Button variant="outline" size="sm">
                          Reschedule
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default UserAppointmentsPage;
