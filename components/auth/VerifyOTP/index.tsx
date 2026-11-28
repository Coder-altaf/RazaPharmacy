"use client";

import { useState, useRef, useEffect } from "react";
import type { KeyboardEvent, ClipboardEvent } from "react";
import { Loader2, RefreshCw, ShieldCheck } from "lucide-react";

interface VerifyOTPProps {
  onVerify?: (otp: string) => void;
  onResend?: () => void;
}

export default function VerifyOTP({ onVerify, onResend }: VerifyOTPProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(30);
  const [message, setMessage] = useState("");

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const otpValue = otp.join("");

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value: string, index: number) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedOTP = [...otp];
    updatedOTP[index] = digit;

    setOtp(updatedOTP);
    setMessage("");

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pastedOTP = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    const updatedOTP = Array.from(
      { length: 6 },
      (_, index) => pastedOTP[index] || "",
    );

    setOtp(updatedOTP);
    setMessage("");

    inputRefs.current[Math.min(pastedOTP.length, 5)]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^\d{6}$/.test(otpValue)) {
      setMessage("Please enter a valid 6-digit OTP.");
      return;
    }

    setMessage("");
    setLoading(true);

    try {
      if (onVerify) {
        await onVerify(otpValue);
      } else {
        setMessage("OTP verification API is not connected yet.");
      }
    } catch {
      setMessage("OTP verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0 || resending) return;

    setResending(true);
    setMessage("");

    try {
      if (onResend) {
        await onResend();
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
        setTimer(30);
      } else {
        setMessage("Resend OTP API is not connected yet.");
      }
    } catch {
      setMessage("Unable to resend OTP. Please try again.");
    } finally {
      setResending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <ShieldCheck size={34} />
        </div>
      </div>

      {/* Description */}
      <p className="text-center text-sm leading-6 text-gray-600">
        We have sent a verification code to your registered email or mobile
        number. Please enter the code below.
      </p>

      {/* OTP Inputs */}
      <div>
        <label className="mb-3 block text-center text-sm font-semibold text-gray-700">
          Enter 6-digit OTP
        </label>

        <div className="flex justify-center gap-2 sm:gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={index === 0 ? handlePaste : undefined}
              aria-label={`OTP digit ${index + 1}`}
              className="h-12 w-10 rounded-xl border border-gray-200 bg-gray-50 text-center text-xl font-bold text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 sm:h-14 sm:w-12"
              required
            />
          ))}
        </div>
      </div>

      {/* Message */}
      {message && (
        <div
          role="alert"
          className="rounded-xl border border-red-100 bg-red-50 p-3 text-center text-sm text-red-600"
        >
          {message}
        </div>
      )}

      {/* Verify Button */}
      <button
        type="submit"
        disabled={loading || otpValue.length !== 6}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/10 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 size={19} className="animate-spin" />
            Verifying...
          </>
        ) : (
          "Verify OTP"
        )}
      </button>

      {/* Resend OTP */}
      <div className="text-center">
        <p className="text-sm text-gray-500">Didn't receive the OTP?</p>

        <button
          type="button"
          onClick={handleResend}
          disabled={timer > 0 || resending}
          className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 disabled:cursor-not-allowed disabled:text-gray-400"
        >
          {resending ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <RefreshCw size={15} />
          )}

          {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
        </button>
      </div>
    </form>
  );
}
