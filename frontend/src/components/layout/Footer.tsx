import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold">MediQueue</span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Smart hospital queue management system for seamless appointment booking and reduced waiting times.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-background/70 hover:text-primary transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/appointment" className="text-background/70 hover:text-primary transition-colors text-sm">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/user_app" className="text-background/70 hover:text-primary transition-colors text-sm">
                  My Appointments
                </Link>
              </li>
              <li>
                <Link to="/user_login" className="text-background/70 hover:text-primary transition-colors text-sm">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:+917058179067" className="hover:text-primary transition-colors">
                  +91 7058179067
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:saurabhkharsade18@gmail.com" className="hover:text-primary transition-colors">
                  saurabhkharsade18@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span>JSPM College, Pune, India</span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="font-semibold mb-4">Working Hours</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Clock className="w-4 h-4 text-primary" />
                <div>
                  <p>Monday - Friday</p>
                  <p className="text-background/50">8:00 AM - 8:00 PM</p>
                </div>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Clock className="w-4 h-4 text-primary" />
                <div>
                  <p>Saturday - Sunday</p>
                  <p className="text-background/50">9:00 AM - 5:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider !bg-background/10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
          <p>© 2024 MediQueue. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
