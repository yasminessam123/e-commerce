"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Mail, KeyRound, LockKeyhole, Lock, ShieldCheck, ArrowLeft, Check, Eye, EyeOff } from "lucide-react";
import { forgotPassword, verifyResetCode, resetPassword } from "@/actions/auth.action";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  async function sendCode() {
    setLoading(true);
    const res = await forgotPassword(email);
    setLoading(false);
    if (res && (res.status === "success" || (res.statusMsg && res.statusMsg.toLowerCase() === "success"))) {
      return true;
    }
    return false;
  }

  async function handleEmail() {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    const ok = await sendCode();
    if (ok) {
      toast.success("Reset code sent to your email");
      setStep(2);
    } else {
      toast.error("This email is not registered");
    }
  }

  async function handleResend() {
    const ok = await sendCode();
    if (ok) {
      toast.success("Code sent again");
    } else {
      toast.error("Something went wrong, try again" );
    }
  }

  async function handleCode() {
    if (!code) {
      toast.error("Please enter the code");
      return;
    }
    setLoading(true);
    const res = await verifyResetCode(code);
    setLoading(false);
   if (res && res.status && res.status.toLowerCase() === "success") {
      toast.success("Code verified");
      setStep(3);
    } else {
      toast.error("Invalid code, please try again");
    }
  }

  async function handleReset() {
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    const res = await resetPassword(email, newPassword);
    setLoading(false);
    if (res && (res.status === "success" || res.token)) {
      toast.success("Password changed successfully, please sign in");
      router.push("/login");
    } else {
      toast.error("Something went wrong, try again" );
    }
  }

  const stepIcons = [Mail, KeyRound, LockKeyhole];

  const headings = [
    { title: "Forgot Password?", sub: "No worries, we'll send you a reset code" },
    { title: "Check Your Email", sub: "Enter the 6-digit code sent to " + email },
    { title: "Create New Password", sub: "Your new password must be different from previous passwords" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white">
      <div className="flex w-full max-w-4xl items-center gap-10">

        <div className="hidden md:flex flex-1 flex-col gap-6">
          <div className="bg-green-50 rounded-3xl p-10 flex items-center justify-center gap-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <Mail className="text-green-500" />
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <Lock className="text-green-600" size={36} />
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <ShieldCheck className="text-green-500" />
            </div>
          </div>
          <h2 className="text-2xl font-bold">Reset Your Password</h2>
          <p className="text-gray-500">Don't worry, it happens to the best of us. We'll help you get back into your account in no time.</p>
          <div className="flex gap-6 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <Mail size={16} className="text-green-600" /> Email Verification
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck size={16} className="text-green-600" /> Secure Reset
            </span>
            <span className="flex items-center gap-1">
              <Lock size={16} className="text-green-600" /> Encrypted
            </span>
          </div>
        </div>

        <div className="flex-1 border rounded-2xl p-8 shadow-sm flex flex-col gap-5">
          <h1 className="text-2xl font-bold text-green-600 text-center">FreshCart</h1>

          <div className="text-center">
            <h2 className="text-xl font-bold">{headings[step - 1].title}</h2>
            <p className="text-gray-500 text-sm">{headings[step - 1].sub}</p>
          </div>

          <div className="flex items-center justify-center">
            {stepIcons.map(function (Icon, i) {
              const n = i + 1;
              const done = step > n;
              const active = step >= n;
              return (
                <div key={n} className="flex items-center">
                  <div className={active ? "w-9 h-9 rounded-full flex items-center justify-center bg-green-600 text-white" : "w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 text-gray-400"}>
                    {done ? <Check size={16} /> : <Icon size={16} />}
                  </div>
                  {n < 3 && <div className={step > n ? "w-8 h-0.5 bg-green-600" : "w-8 h-0.5 bg-gray-200"} />}
                </div>
              );
            })}
          </div>

          {step === 1 && (
            <div className="flex flex-col gap-4">
              <label className="text-sm font-medium">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="email" placeholder="Enter your email address" value={email} onChange={function (e) { setEmail(e.target.value); }} className="w-full border rounded-lg pl-9 pr-3 py-2 outline-none focus:border-green-600" />
              </div>
              <button onClick={handleEmail} disabled={loading} className="w-full bg-green-600 text-white rounded-lg py-2 font-medium disabled:opacity-50">
                {loading ? "Sending..." : "Send Reset Code"}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <label className="text-sm font-medium">Verification Code</label>
              <input type="text" maxLength={6} placeholder="......" value={code} onChange={function (e) { setCode(e.target.value); }} className="w-full border rounded-lg px-3 py-2 outline-none focus:border-green-600 text-center tracking-[0.5em]" />
              <p className="text-sm text-gray-500 text-center">
                Didn't receive the code? <button onClick={handleResend} className="text-green-600 font-medium">Resend Code</button>
              </p>
              <button onClick={handleCode} disabled={loading} className="w-full bg-green-600 text-white rounded-lg py-2 font-medium disabled:opacity-50">
                {loading ? "Verifying..." : "Verify Code"}
              </button>
              <button onClick={function () { setStep(1); }} className="text-sm text-gray-500 flex items-center justify-center gap-1">
                <ArrowLeft size={14} /> Change email address
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <label className="text-sm font-medium">New Password</label>
              <div className="relative">
                <LockKeyhole size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type={showNew ? "text" : "password"} placeholder="Enter new password" value={newPassword} onChange={function (e) { setNewPassword(e.target.value); }} className="w-full border rounded-lg pl-9 pr-10 py-2 outline-none focus:border-green-600" />
                <button type="button" onClick={function () { setShowNew(!showNew); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <label className="text-sm font-medium">Confirm Password</label>
              <div className="relative">
                <LockKeyhole size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type={showConfirm ? "text" : "password"} placeholder="Confirm new password" value={confirmPassword} onChange={function (e) { setConfirmPassword(e.target.value); }} className="w-full border rounded-lg pl-9 pr-10 py-2 outline-none focus:border-green-600" />
                <button type="button" onClick={function () { setShowConfirm(!showConfirm); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <button onClick={handleReset} disabled={loading} className="w-full bg-green-600 text-white rounded-lg py-2 font-medium disabled:opacity-50">
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-2">
              <Link href="/login" className="text-sm text-gray-500 flex items-center justify-center gap-1">
                <ArrowLeft size={14} /> Back to Sign In
              </Link>
              <p className="text-sm text-center text-gray-500">
                Remember your password? <Link href="/login" className="text-green-600 font-medium">Sign In</Link>
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}