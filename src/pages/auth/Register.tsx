import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Register: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);
    const res = await signUp(email, password, fullName, phone);
    setIsSubmitting(false);

    if (res.success) {
      navigate('/account');
    } else {
      setError(res.error || 'Failed to create account.');
    }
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
            Bespoke Client Registration
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#171414] tracking-tight">
            Join the World of Luxe
          </h1>
          <p className="text-xs text-[#171414]/70">
            Enjoy private salon privileges, address saving, and order tracking.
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
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#B99462] absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Lady Amina Al-Hassan"
                className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 pl-10 pr-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#B99462] absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@luxury.ng"
                className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 pl-10 pr-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
              Phone Number (WhatsApp) *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#B99462] absolute left-3.5 top-3" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08031234567"
                className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 pl-10 pr-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
              Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#B99462] absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 pl-10 pr-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
              Confirm Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#B99462] absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 pl-10 pr-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-sans font-semibold tracking-luxury uppercase transition-all duration-300 shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Creating Profile...' : 'Complete Registration'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2 text-xs font-sans text-[#171414]/70">
          <span>Already registered? </span>
          <Link to="/login" className="text-[#7B1528] font-semibold hover:underline">
            Sign In Here
          </Link>
        </div>

      </div>
    </div>
  );
};
