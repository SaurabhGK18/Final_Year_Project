import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MainLayout from "@/components/layout/MainLayout";
import { Mail, Lock, ArrowRight, AlertCircle, Stethoscope, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

type LoginRole = 'PATIENT' | 'DOCTOR';

const UserLoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, getRedirectPath } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [selectedRole, setSelectedRole] = useState<LoginRole>('PATIENT');
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Use admin_login for DOCTOR role, user_login for PATIENT role
      const isAdminLogin = selectedRole === 'DOCTOR';
      await login(formData.email, formData.password, isAdminLogin);
      
      // Get redirect path from location state or based on role
      const from = (location.state as any)?.from?.pathname;
      const redirectPath = from || getRedirectPath(selectedRole);
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md animate-fade-in">
          <div className="card-premium p-8 md:p-10">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold">Welcome Back</h1>
              <p className="text-muted-foreground mt-2">
                Sign in to access your appointments
              </p>
            </div>

            {/* Role Selector */}
            <div className="flex gap-3 mb-6">
              <button
                type="button"
                onClick={() => setSelectedRole('PATIENT')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all",
                  selectedRole === 'PATIENT' 
                    ? "border-primary bg-primary/10 text-primary" 
                    : "border-border hover:border-primary/50"
                )}
              >
                <User className="w-5 h-5" />
                <span className="font-medium">Patient</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('DOCTOR')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all",
                  selectedRole === 'DOCTOR' 
                    ? "border-primary bg-primary/10 text-primary" 
                    : "border-border hover:border-primary/50"
                )}
              >
                <Stethoscope className="w-5 h-5" />
                <span className="font-medium">Doctor</span>
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10 text-destructive mb-6">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-12 h-12 rounded-xl input-focus-ring"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-12 h-12 rounded-xl input-focus-ring"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-muted-foreground">Remember me</span>
                </label>
                <Link to="#" className="text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
                {!isLoading && <ArrowRight className="w-5 h-5 ml-1" />}
              </Button>
            </form>

            <div className="divider" />

            <p className="text-center text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/user_register" className="text-primary font-semibold hover:underline">
                Sign Up
              </Link>
            </p>

            <div className="mt-6 text-center">
              <Link to="/admin_login" className="text-sm text-muted-foreground hover:text-primary">
                Admin Login →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default UserLoginPage;
