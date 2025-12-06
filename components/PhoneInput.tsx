'use client';

import { useState } from 'react';

interface PhoneInputProps {
  onSubmit: (phoneNumber: string) => void;
}

export default function PhoneInput({ onSubmit }: PhoneInputProps) {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'phone' | 'verify'>('phone');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const formatPhoneNumber = (value: string): string => {
    const digits = value.replace(/\D/g, '');
    
    if (digits.length <= 3) {
      return digits;
    } else if (digits.length <= 6) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    } else {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
    setError('');
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setCode(value);
    setError('');
  };

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const digits = phone.replace(/\D/g, '');
    
    if (digits.length !== 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }
    
    const e164 = `+1${digits}`;
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: e164 }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to send code');
        return;
      }

      // If already verified, skip verification
      if (data.verified) {
        onSubmit(e164);
        return;
      }

      setStep('verify');
    } catch (err) {
      setError('Failed to send verification code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (code.length !== 6) {
      setError('Please enter the 6-digit code');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    const e164 = `+1${digits}`;
    
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: e164, code }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Invalid code');
        return;
      }

      if (data.verified) {
        onSubmit(e164);
      }
    } catch (err) {
      setError('Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setStep('phone');
    setCode('');
    setError('');
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="card">
        {step === 'phone' ? (
          <>
            <h3 className="text-lg font-display font-semibold text-white mb-2">
              Enter Your Phone Number
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              We&apos;ll send you a verification code to confirm your number.
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-coral-500/10 border border-coral-500/30 text-coral-400 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSendCode}>
              <div className="flex gap-3">
                <div className="flex-shrink-0 flex items-center px-4 bg-slate rounded-xl border border-slate text-gray-400">
                  +1
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder="(555) 123-4567"
                  className="input-field flex-1"
                  maxLength={14}
                  disabled={isLoading}
                />
              </div>

              <button 
                type="submit" 
                className="btn-primary w-full mt-4"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="spinner" />
                    Sending...
                  </span>
                ) : (
                  'Send Verification Code'
                )}
              </button>
            </form>

            <p className="text-gray-500 text-xs mt-3 text-center">
              Standard SMS rates may apply. We&apos;ll never spam you.
            </p>
          </>
        ) : (
          <>
            <button
              onClick={handleBack}
              className="flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-4 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>

            <h3 className="text-lg font-display font-semibold text-white mb-2">
              Enter Verification Code
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              We sent a 6-digit code to <span className="text-violet-400">{phone}</span>
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-coral-500/10 border border-coral-500/30 text-coral-400 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleVerifyCode}>
              <input
                type="text"
                value={code}
                onChange={handleCodeChange}
                placeholder="000000"
                className="input-field text-center text-2xl font-mono tracking-widest"
                maxLength={6}
                disabled={isLoading}
                autoFocus
              />

              <button 
                type="submit" 
                className="btn-primary w-full mt-4"
                disabled={isLoading || code.length !== 6}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="spinner" />
                    Verifying...
                  </span>
                ) : (
                  'Verify & Continue'
                )}
              </button>
            </form>

            <button
              onClick={handleSendCode}
              className="w-full mt-3 text-sm text-gray-400 hover:text-violet-400 transition-colors"
              disabled={isLoading}
            >
              Didn&apos;t receive the code? Send again
            </button>
          </>
        )}
      </div>
    </div>
  );
}
