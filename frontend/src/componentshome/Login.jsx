import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, EyeOff, Mail, Lock, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../context/AuthContext"; // ✅ using context instead of authService

export function Login({ isOpen, onClose }) {
  const { login, forgotPassword, verifyOTP, resetPassword } = useAuth();
  const navigate = useNavigate();

  const [currentView, setCurrentView] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) document.getElementById(`otp-${index + 1}`)?.focus();
  };

  // ✅ LOGIN FUNCTION (using context)
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const result = await login(formData.email, formData.password);

    if (result.success) {
      alert("Login successful!");
      // Determine redirect path from returned user role
      const user = result.user;
      const role = user?.role?.toString?.().toLowerCase?.();

      let redirectPath = '/';
      if (role === 'admin' || role?.includes('admin')) {
        redirectPath = '/admin/dashboard';
      } else if (role === 'employee' || role?.includes('employee') || role?.includes('emp')) {
        redirectPath = '/employee/dashboard';
      }

      onClose();
      // Force full navigation to ensure protected routes read localStorage/token
      window.location.href = redirectPath;
    } else {
      alert(result.message || "Invalid credentials!");
      // Close modal and navigate to the main login page so the modal won't re-open
      onClose();
      navigate('/login');
    }
    setIsLoading(false);
  };

  // ✅ FORGOT PASSWORD
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!formData.email) return alert("Please enter your email");
    setIsLoading(true);
    const result = await forgotPassword(formData.email);

    if (result.success) {
      alert(result.message);
      setCurrentView("verify-otp");
    } else {
      alert(result.message || 'Invalid credentials!');
    }
    setIsLoading(false);
  };

  // ✅ VERIFY OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otpValue = otp.join("");
    if (otpValue.length !== 6) return alert("Please enter complete OTP");
    setIsLoading(true);

    const result = await verifyOTP(otpValue);
    if (result.success) {
      alert("OTP verified successfully!");
      setIsOtpVerified(true);
      setCurrentView("reset-password");
    } else {
      alert(result.message);
    }

    setIsLoading(false);
  };

  // ✅ RESET PASSWORD
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setIsLoading(true);
    const result = await resetPassword(formData.newPassword);

    if (result.success) {
      alert("Password reset successfully!");
      setCurrentView("login");
    } else {
      alert(result.message);
    }

    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Background */}
          <div className="absolute inset-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920"
              alt="Office Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 p-2 rounded-full"
          >
            <X size={28} />
          </button>

          {/* Login Box */}
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="relative w-full max-w-md"
          >
            <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] p-8">
                <h2 className="text-white text-3xl font-semibold">
                  {currentView === "login" && "Welcome Back"}
                  {currentView === "forgot" && "Forgot Password"}
                  {currentView === "verify-otp" && "Verify OTP"}
                  {currentView === "reset-password" && "Reset Password"}
                </h2>
                <p className="text-white/80">
                  {currentView === "login" &&
                    "Sign in to access your employee portal"}
                  {currentView === "forgot" && "Enter your email to receive OTP"}
                  {currentView === "verify-otp" &&
                    "Enter the OTP sent to your email"}
                  {currentView === "reset-password" &&
                    "Set your new password to continue"}
                </p>
              </div>

              <div className="p-8">
                {/* 🔹 LOGIN FORM */}
                {currentView === "login" && (
                  <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                      <Label>Email Address</Label>
                      <Input
                        name="email"
                        type="email"
                        placeholder="employee@kggroup.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div>
                      <Label>Password</Label>
                      <div className="relative">
                        <Input
                          name="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={formData.password}
                          onChange={handleInputChange}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={() => setCurrentView("forgot")}
                        className="text-sm text-[#1E3A8A] hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A]"
                    >
                      {isLoading ? "Signing In..." : "Sign In"}
                    </Button>
                  </form>
                )}

                {/* 🔹 FORGOT PASSWORD */}
                {currentView === "forgot" && (
                  <form onSubmit={handleSendOtp} className="space-y-5">
                    <Label>Email Address</Label>
                    <Input
                      name="email"
                      type="email"
                      placeholder="employee@kggroup.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A]"
                    >
                      {isLoading ? "Sending OTP..." : "Send OTP"}
                    </Button>
                    <button
                      type="button"
                      onClick={() => setCurrentView("login")}
                      className="text-sm text-gray-600 hover:text-[#1E3A8A]"
                    >
                      <ArrowLeft size={16} /> Back to Login
                    </button>
                  </form>
                )}

                {/* 🔹 VERIFY OTP */}
                {currentView === "verify-otp" && (
                  <form onSubmit={handleVerifyOtp} className="space-y-5">
                    <p className="text-gray-600 text-center">
                      Enter the OTP sent to {formData.email}
                    </p>
                    <div className="flex justify-center gap-2">
                      {otp.map((digit, i) => (
                        <Input
                          key={i}
                          id={`otp-${i}`}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(e.target.value, i)}
                          className="w-12 h-12 text-center font-bold"
                        />
                      ))}
                    </div>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A]"
                    >
                      {isLoading ? "Verifying..." : "Verify OTP"}
                    </Button>
                    <button
                      type="button"
                      onClick={() => setCurrentView("forgot")}
                      className="text-sm text-gray-600 hover:text-[#1E3A8A]"
                    >
                      <ArrowLeft size={16} /> Back
                    </button>
                  </form>
                )}

                {/* 🔹 RESET PASSWORD */}
                {currentView === "reset-password" && (
                  <form onSubmit={handleResetPassword} className="space-y-5">
                    <Label>New Password</Label>
                    <Input
                      name="newPassword"
                      type="password"
                      placeholder="Enter new password"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      required
                    />
                    <Label>Confirm Password</Label>
                    <Input
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm new password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                    />
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A]"
                    >
                      {isLoading ? "Resetting..." : "Reset Password"}
                    </Button>
                    <button
                      type="button"
                      onClick={() => setCurrentView("login")}
                      className="text-sm text-gray-600 hover:text-[#1E3A8A]"
                    >
                      <ArrowLeft size={16} /> Back to Login
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
