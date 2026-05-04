import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MainLayout from "@/components/layout/MainLayout";
import { 
  CalendarCheck, 
  Clock, 
  Users, 
  Shield, 
  ChevronRight,
  Stethoscope,
  Building2,
  ClipboardList,
  Star,
  ArrowRight
} from "lucide-react";
import heroImage from "@/assets/hero-hospital.jpg";


const LandingPage = () => {
  const features = [
    {
      icon: CalendarCheck,
      title: "Easy Booking",
      description: "Book your appointment in just a few clicks with our intuitive interface."
    },
    {
      icon: Clock,
      title: "Smart Queue System",
      description: "Know your exact queue number and estimated waiting time before arriving."
    },
    {
      icon: Users,
      title: "Multiple Specialists",
      description: "Access various medical specialities across different hospitals."
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your medical data is protected with enterprise-grade security."
    }
  ];

  const stats = [
    { value: "10K+", label: "Patients Served" },
    { value: "50+", label: "Hospitals" },
    { value: "200+", label: "Doctors" },
    { value: "98%", label: "Satisfaction Rate" }
  ];

  const specialities = [
    { name: "General Medicine", icon: Stethoscope },
    { name: "Cardiology", icon: ClipboardList },
    { name: "Orthopedics", icon: Building2 },
    { name: "Pediatrics", icon: Users },
    { name: "Dermatology", icon: Shield },
    { name: "ENT", icon: Star },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="hero-badge">
                <Star className="w-4 h-4" />
                <span>Trusted by 10,000+ patients</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Skip the Wait,
                <span className="text-gradient-primary block mt-2">Book Smart</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                MediQueue revolutionizes hospital visits with intelligent queue management. 
                Know your queue number before you arrive.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/appointment">
                  <Button variant="hero" size="xl">
                    Book Appointment
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </Button>
                </Link>
                <Link to="/user_login">
                  <Button variant="hero-outline" size="xl">
                    View My Appointments
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i} 
                      className="w-10 h-10 rounded-full bg-primary-light border-2 border-background flex items-center justify-center"
                    >
                      <span className="text-primary text-xs font-semibold">P{i}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">4.9 from 2,000+ reviews</p>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block animate-fade-in-up">
              <div className="relative z-10">
                <div className="card-premium p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Your Queue Number</p>
                      <p className="text-4xl font-bold text-primary mt-1">07</p>
                    </div>
                    <div className="queue-number animate-pulse-glow">07</div>
                  </div>
                  
                  <div className="divider" />
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Stethoscope className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">Dr. Priya Sharma</p>
                        <p className="text-sm text-muted-foreground">Cardiologist</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-muted">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Estimated Wait</p>
                        <p className="font-semibold">~20 minutes</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/10">
                      <CalendarCheck className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Time Slot</p>
                        <p className="font-semibold text-primary">10:00 AM - 11:00 AM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>

        {/* Background Image Decoration */}
        <div 
          className="absolute top-0 right-0 w-1/2 h-full hidden lg:block opacity-30"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            maskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
          }}
        />
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">{stat.value}</p>
                <p className="text-primary-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="section-title">Why Choose MediQueue?</h2>
            <p className="section-subtitle mx-auto">
              Experience the future of healthcare appointments with our smart queue management system.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="card-premium p-6 md:p-8 text-center group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:shadow-primary transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialities Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="section-title">Medical Specialities</h2>
            <p className="section-subtitle mx-auto">
              Access a wide range of medical specialists across our partner hospitals.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {specialities.map((spec, index) => (
              <Link 
                key={index}
                to="/appointment"
                className="stat-card p-6 text-center group hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                  <spec.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <p className="font-medium text-sm">{spec.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle mx-auto">
              Book your appointment in 3 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                step: "01",
                title: "Select Hospital & Doctor",
                description: "Choose from our network of hospitals and find the right specialist for your needs."
              },
              {
                step: "02",
                title: "Pick Your Time Slot",
                description: "View available slots and select the one that works best for your schedule."
              },
              {
                step: "03",
                title: "Get Queue Number",
                description: "Receive your queue number instantly and know your estimated waiting time."
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-6xl md:text-7xl font-bold text-primary/10 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
                
                {index < 2 && (
                  <ChevronRight className="hidden md:block absolute top-12 -right-6 w-8 h-8 text-primary/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="card-premium p-8 md:p-12 lg:p-16 bg-gradient-primary text-primary-foreground text-center relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Ready to Skip the Queue?
              </h2>
              <p className="text-lg md:text-xl opacity-90 mb-8">
                Join thousands of patients who save time with MediQueue's smart booking system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/user_register">
                  <Button 
                    size="xl" 
                    className="bg-background text-primary hover:bg-background/90 shadow-lg"
                  >
                    Create Free Account
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </Button>
                </Link>
                <Link to="/appointment">
                  <Button 
                    size="xl" 
                    variant="outline"
                    className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    Book Appointment
                  </Button>
                </Link>
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default LandingPage;
