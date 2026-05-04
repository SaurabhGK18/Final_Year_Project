import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MainLayout from "@/components/layout/MainLayout";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Calendar, 
  Clock, 
  Building2, 
  Users,
  Search,
  CheckCircle2,
  XCircle,
  Clock4,
  TrendingUp,
  CalendarCheck,
  UserCheck,
  Activity,
  Filter,
  Download
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  hospital: string;
  doctor: string;
  speciality: string;
  date: string;
  timeSlot: string;
  queueNumber: number;
  status: "pending" | "in-progress" | "completed" | "cancelled";
}

interface DashboardStats {
  totalAppointments: number;
  todayAppointments: number;
  activePatients: number;
  avgWaitTime: string;
}

const AdminDashboard = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [filter, setFilter] = useState<"all" | "pending" | "in-progress" | "completed" | "cancelled">("all");
  const [dateFilter, setDateFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    // This would call your backend API: GET /admin/
    // Example:
    // const response = await fetch('/admin/');
    // const data = await response.json();
    // setAppointments(data.appointments);
    // setStats(data.stats);

    // Mock data for UI demo
    setTimeout(() => {
      setStats({
        totalAppointments: 1247,
        todayAppointments: 48,
        activePatients: 892,
        avgWaitTime: "18 min"
      });

      setAppointments([
        {
          id: "1",
          patientName: "Amit Kumar",
          patientEmail: "amit@example.com",
          hospital: "Apollo Hospital",
          doctor: "Dr. Priya Sharma",
          speciality: "Cardiology",
          date: "2024-01-15",
          timeSlot: "10:00 AM - 11:00 AM",
          queueNumber: 7,
          status: "pending"
        },
        {
          id: "2",
          patientName: "Priya Singh",
          patientEmail: "priya@example.com",
          hospital: "Apollo Hospital",
          doctor: "Dr. Rahul Verma",
          speciality: "General Medicine",
          date: "2024-01-15",
          timeSlot: "10:00 AM - 11:00 AM",
          queueNumber: 3,
          status: "in-progress"
        },
        {
          id: "3",
          patientName: "Rahul Sharma",
          patientEmail: "rahul@example.com",
          hospital: "AIIMS Delhi",
          doctor: "Dr. Anita Desai",
          speciality: "Orthopedics",
          date: "2024-01-14",
          timeSlot: "02:00 PM - 03:00 PM",
          queueNumber: 12,
          status: "completed"
        },
        {
          id: "4",
          patientName: "Sneha Patel",
          patientEmail: "sneha@example.com",
          hospital: "Fortis Healthcare",
          doctor: "Dr. Vikram Shah",
          speciality: "Dermatology",
          date: "2024-01-14",
          timeSlot: "11:00 AM - 12:00 PM",
          queueNumber: 5,
          status: "cancelled"
        },
      ]);
      setIsLoading(false);
    }, 1000);
  };

  const filteredAppointments = appointments.filter(apt => {
    const matchesFilter = filter === "all" || apt.status === filter;
    const matchesDate = !dateFilter || apt.date === dateFilter;
    const matchesSearch = apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         apt.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         apt.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesDate && matchesSearch;
  });

  const getStatusConfig = (status: Appointment["status"]) => {
    switch (status) {
      case "pending":
        return { 
          label: "Pending", 
          icon: Clock4, 
          className: "badge-warning" 
        };
      case "in-progress":
        return { 
          label: "In Progress", 
          icon: Activity, 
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
      day: 'numeric'
    });
  };

  const updateStatus = async (appointmentId: string, newStatus: Appointment["status"]) => {
    // This would call your backend to update appointment status
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      )
    );
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage appointments and monitor hospital operations</p>
          </div>
          <Button variant="outline" className="gap-2 animate-fade-in">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {[
            { label: "Total Appointments", value: stats?.totalAppointments || 0, icon: CalendarCheck, color: "text-primary" },
            { label: "Today's Appointments", value: stats?.todayAppointments || 0, icon: Calendar, color: "text-accent" },
            { label: "Active Patients", value: stats?.activePatients || 0, icon: UserCheck, color: "text-success" },
            { label: "Avg Wait Time", value: stats?.avgWaitTime || "-", icon: TrendingUp, color: "text-warning" },
          ].map((stat, index) => (
            <div 
              key={index} 
              className="stat-card animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl md:text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={cn("w-10 h-10 rounded-xl bg-muted flex items-center justify-center", stat.color)}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="card-premium p-6 mb-6 animate-fade-in-up">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by patient, doctor, or hospital..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-11 rounded-xl"
              />
            </div>
            <div className="flex gap-3">
              <Input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="h-11 rounded-xl w-auto"
              />
              <Select value={filter} onValueChange={(v) => setFilter(v as any)}>
                <SelectTrigger className="w-40 h-11 rounded-xl">
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="card-premium overflow-hidden animate-fade-in-up">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold">Appointments</h2>
          </div>

          {isLoading ? (
            <div className="p-6 space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-4 animate-pulse">
                  <div className="w-12 h-12 bg-muted rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-1/3" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No Appointments Found</h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or search query
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-4 font-medium text-muted-foreground">Queue</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Patient</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Doctor</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Hospital</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Date & Time</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((apt, index) => {
                    const statusConfig = getStatusConfig(apt.status);
                    return (
                      <tr 
                        key={apt.id} 
                        className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                      >
                        <td className="p-4">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center font-bold",
                            apt.status === "pending" || apt.status === "in-progress"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          )}>
                            {String(apt.queueNumber).padStart(2, '0')}
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="font-medium">{apt.patientName}</p>
                          <p className="text-sm text-muted-foreground">{apt.patientEmail}</p>
                        </td>
                        <td className="p-4">
                          <p className="font-medium">{apt.doctor}</p>
                          <p className="text-sm text-muted-foreground">{apt.speciality}</p>
                        </td>
                        <td className="p-4 hidden lg:table-cell">
                          <p className="text-sm">{apt.hospital}</p>
                        </td>
                        <td className="p-4 hidden md:table-cell">
                          <p className="text-sm">{formatDate(apt.date)}</p>
                          <p className="text-sm text-muted-foreground">{apt.timeSlot}</p>
                        </td>
                        <td className="p-4">
                          <span className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium",
                            statusConfig.className
                          )}>
                            <statusConfig.icon className="w-3 h-3" />
                            {statusConfig.label}
                          </span>
                        </td>
                        <td className="p-4">
                          {apt.status === "pending" && (
                            <Button 
                              size="sm" 
                              onClick={() => updateStatus(apt.id, "in-progress")}
                            >
                              Start
                            </Button>
                          )}
                          {apt.status === "in-progress" && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="text-success border-success hover:bg-success/10"
                              onClick={() => updateStatus(apt.id, "completed")}
                            >
                              Complete
                            </Button>
                          )}
                          {(apt.status === "completed" || apt.status === "cancelled") && (
                            <span className="text-sm text-muted-foreground">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default AdminDashboard;
