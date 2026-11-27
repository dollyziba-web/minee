import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/account';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const res = await signIn(email, password);
    setIsSubmitting(false);

    if (res.success) {
      if (email.toLowerCase().includes('admin')) {
        navigate('/admin');
      } else {
        navigate(from);
      }
    } else {
      setError(res.error || 'Invalid luxury client credentials.');
    }
  };

  const handleQuickFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="min-h-screen bg-[#F8EDE6] pt-12 pb-24 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-[#B99462]/30 p-8 sm:p-10 shadow-lg rounded-xs space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block group mb-1">
            <span className="font-serif text-2xl tracking-[0.2em] font-medium text-[#7B1528] group-hover:text-[#671C27] transition-colors">
              ZINAT LUXE
            </span>
          </Link>
          <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] block font-semibold">
            Private Client Portal
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#171414] tracking-tight">
            Sign In to Your Account
          </h1>
          <p className="text-xs text-[#171414]/70">
            Access your orders, bespoke wishlist, and saved addresses.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xs text-center font-sans">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#B99462] absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@zinatluxe.com"
                className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 pl-10 pr-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block">
                Password
              </label>
              <Link 
                to="/forgot-password" 
                className="text-[10px] text-[#B99462] hover:text-[#7B1528] transition-colors"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#B99462] absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 pl-10 pr-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-sans font-semibold tracking-luxury uppercase transition-all duration-300 shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Signing In...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo One-Click Access Badges */}
        <div className="border-t border-[#7B1528]/15 pt-5 space-y-2.5">
          <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold block text-center">
            Demo Client Credentials
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickFill('client@zinatluxe.com', 'LuxePass2026!')}
              className="p-2 border border-[#B99462]/40 text-center hover:bg-[#F8EDE6] text-[11px] text-[#171414] font-medium transition-colors"
            >
              Demo Client
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('admin@zinatluxe.com', 'ZinatAdmin2026!')}
              className="p-2 border border-[#7B1528]/40 bg-[#7B1528]/5 text-center hover:bg-[#7B1528]/10 text-[11px] text-[#7B1528] font-medium transition-colors"
            >
              Admin Director
            </button>
          </div>
        </div>

        {/* Footer Link */}
        <div className="text-center pt-2 text-xs font-sans text-[#171414]/70">
          <span>New to Zinat Luxe? </span>
          <Link to="/register" className="text-[#7B1528] font-semibold hover:underline">
            Register as a Client
          </Link>
        </div>

      </div>
    </div>
  );
};
