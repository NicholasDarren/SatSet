"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { useAuthStore } from "@/store";

const MAJORS = [
  "International Business Management",
  "Accounting",
  "Visual Communication Design",
  "Architecture",
  "Fashion Design Business",
  "Hotel & Tourism Business",
  "Culinary Business",
  "Informatics",
  "Information System for Business",
  "Medicine",
  "Dental Medicine",
  "Psychology",
];

// Restrict schema to only customer and hustler
const registerSchema = z.object({
  fullName: z.string().min(2, "Nama minimal 2 karakter"),
  major: z.string().min(1, "Silakan pilih jurusan"),
  phone: z.string().min(10, "Nomor telepon minimal 10 digit"),
  email: z.string()
    .email("Format email tidak valid")
    .refine(
      (val) => val.endsWith("@student.ciputra.ac.id") || val.endsWith("@ciputra.ac.id"),
      { message: "Harus menggunakan email UC (student.ciputra.ac.id atau ciputra.ac.id)" }
    ),
  password: z.string().min(6, "Password minimal 6 karakter"),
  confirmPassword: z.string(),
  role: z.enum(["customer", "hustler"]),
  termsAccepted: z.boolean().refine(val => val === true, "Anda harus menyetujui syarat dan ketentuan"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

function getPasswordStrength(password: string): { level: number; label: string; color: string } {
  let strength = 0;
  if (password.length >= 6) strength++;
  if (password.length >= 10) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength <= 1) return { level: 1, label: "Lemah", color: "bg-red-400" };
  if (strength <= 2) return { level: 2, label: "Sedang", color: "bg-yellow-400" };
  if (strength <= 3) return { level: 3, label: "Kuat", color: "bg-orange-400" };
  return { level: 4, label: "Sangat Kuat", color: "bg-green-400" };
}

function RegisterPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, setUser, setToken, setHustlerMode } = useAuthStore();
  
  // Check if user is upgrading from profile or is already logged in as non-hustler
  const isUpgrade = searchParams.get("upgrade") === "hustler" || !!(user && user.role !== "hustler");

  const [form, setForm] = useState<RegisterForm>({
    fullName: (isUpgrade && user?.name) || "",
    major: (isUpgrade && user?.major) || "",
    phone: (isUpgrade && user?.phone) ? user.phone.replace("+62", "").trim() : "",
    email: (isUpgrade && user?.email) || "",
    password: "",
    confirmPassword: "",
    role: isUpgrade ? "hustler" : "customer",
    termsAccepted: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof RegisterForm | "ktpPhoto" | "ktpSelfiePhoto", string>>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Hustler Document states
  const [ktpPhotoName, setKtpPhotoName] = useState<string>("");
  const [ktpSelfiePhotoName, setKtpSelfiePhotoName] = useState<string>("");

  // Redirect logged-in users who aren't upgrading
  useEffect(() => {
    if (user && !isUpgrade) {
      if (user.role === "hustler") {
        router.push("/hustler/home");
      } else {
        router.push("/home");
      }
    }
  }, [user, isUpgrade, router]);

  // Sync logged-in user data for upgrade prefill
  useEffect(() => {
    if (user && isUpgrade) {
      setForm((prev) => ({
        ...prev,
        fullName: user.name || "",
        major: user.major || "",
        phone: user.phone ? user.phone.replace("+62", "").replace(/[^0-9]/g, "").trim() : "",
        email: user.email || "",
        role: "hustler",
      }));
    }
  }, [user, isUpgrade]);

  const passwordStrength = getPasswordStrength(form.password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setGeneralError(null);

    // ==========================================
    // UPGRADE HUSTLER FORM SUBMISSION
    // ==========================================
    if (isUpgrade) {
      const fieldErrors: Partial<Record<keyof RegisterForm | "ktpPhoto" | "ktpSelfiePhoto", string>> = {};
      
      if (form.fullName.trim().length < 2) fieldErrors.fullName = "Nama minimal 2 karakter";
      if (form.major.trim().length < 1) fieldErrors.major = "Silakan pilih jurusan";
      if (form.phone.trim().length < 10) fieldErrors.phone = "Nomor telepon minimal 10 digit";
      if (!ktpPhotoName) fieldErrors.ktpPhoto = "Foto KTP wajib diunggah";
      if (!ktpSelfiePhotoName) fieldErrors.ktpSelfiePhoto = "Foto KTP + Wajah wajib diunggah";

      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
        return;
      }

      setIsLoading(true);
      try {
        const res = await fetch("/api/auth/become-hustler", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: form.email,
            name: form.fullName,
            phone: form.phone.startsWith("0") ? form.phone : `0${form.phone}`,
            major: form.major,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          setGeneralError(data.message || "Gagal melakukan upgrade akun.");
          setIsLoading(false);
          return;
        }

        // Successfully upgraded
        setUser({
          ...user!,
          role: "hustler",
          name: form.fullName,
          phone: form.phone.startsWith("0") ? form.phone : `0${form.phone}`,
          major: form.major,
        });
        setHustlerMode(true);
        router.push("/hustler/home");
      } catch (err) {
        setGeneralError("Terjadi kesalahan jaringan. Sila coba lagi.");
        setIsLoading(false);
      }
      return;
    }

    // ==========================================
    // STANDARD REGISTER FORM SUBMISSION
    // ==========================================
    const result = registerSchema.safeParse(form);
    const fieldErrors: Partial<Record<keyof RegisterForm | "ktpPhoto" | "ktpSelfiePhoto", string>> = {};

    if (!result.success) {
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof RegisterForm;
        fieldErrors[field] = err.message;
      });
    }

    // Hustler uploads check for new accounts
    if (form.role === "hustler") {
      if (!ktpPhotoName) fieldErrors.ktpPhoto = "Foto KTP wajib diunggah";
      if (!ktpSelfiePhotoName) fieldErrors.ktpSelfiePhoto = "Foto KTP + Wajah wajib diunggah";
    }

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
          name: form.fullName,
          phone: form.phone.startsWith("0") ? form.phone : `0${form.phone}`,
          major: form.major,
          role: form.role,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setGeneralError(data.message || "Pendaftaran gagal. Silakan coba lagi.");
        setIsLoading(false);
        return;
      }

      setUser({
        id: data.data.user.id,
        name: data.data.user.name,
        email: data.data.user.email,
        phone: data.data.user.phone || "",
        major: data.data.user.major || "",
        role: data.data.user.role,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      setToken(data.data.token);

      if (form.role === "hustler") {
        setHustlerMode(true);
        router.push("/hustler/home");
      } else {
        router.push("/home");
      }
    } catch (err) {
      setGeneralError("Terjadi kesalahan jaringan. Silakan hubungi admin.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8 relative">
      {/* Background Subtle Shapes */}
      <div className="absolute top-10 left-10 w-32 h-32 rounded-full border border-orange-500/10 pointer-events-none select-none" />
      <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full border border-orange-500/10 pointer-events-none select-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-[#FF6B00] tracking-tight">SATSET</h1>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1">
            {isUpgrade ? "Hustler Registration Upgrade" : "Create New Account"}
          </p>
        </div>

        {/* Card Container */}
        <div className="bg-white rounded-3xl border border-gray-150 shadow-sm p-6 sm:p-8">
          {generalError && (
            <div className="mb-4 p-3.5 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-xs font-bold leading-relaxed">
              {generalError}
            </div>
          )}

          {isUpgrade && (
            <div className="mb-5 p-4 bg-orange-50/50 border border-orange-100 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF6B00] flex items-center justify-center shrink-0">
                ⚡
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-900">Halo, {user?.name}!</h4>
                <p className="text-[10px] text-gray-500 font-semibold mt-0.5 leading-snug">
                  Data diri Anda terisi otomatis. Harap lengkapi unggahan foto KTP untuk mengaktifkan status Hustler.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700">
                  Nama Lengkap
                </label>
                {isUpgrade && (
                  <span className="text-[9px] font-bold uppercase tracking-wider text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-100">
                    Terisi Otomatis
                  </span>
                )}
              </div>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Masukkan nama lengkap"
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.fullName ? "border-red-400" : "border-gray-200"
                } focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm font-semibold transition-all`}
              />
              {errors.fullName && (
                <p className="text-red-500 text-xs font-bold mt-1">{errors.fullName}</p>
              )}
            </div>

            {/* Major / Jurusan */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700">
                  Jurusan
                </label>
                {isUpgrade && (
                  <span className="text-[9px] font-bold uppercase tracking-wider text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-100">
                    Terisi Otomatis
                  </span>
                )}
              </div>
              <div className="relative">
                <select
                  value={form.major}
                  onChange={(e) => setForm({ ...form, major: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.major ? "border-red-400" : "border-gray-200"
                  } focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm font-semibold transition-all bg-white appearance-none pr-10`}
                >
                  <option value="" disabled className="text-gray-400">Pilih Jurusan</option>
                  {form.major && !MAJORS.includes(form.major) && (
                    <option value={form.major} className="text-gray-900">
                      {form.major}
                    </option>
                  )}
                  {MAJORS.map((major) => (
                    <option key={major} value={major} className="text-gray-900">
                      {major}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {errors.major && (
                <p className="text-red-500 text-xs font-bold mt-1">{errors.major}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700">
                  Email
                </label>
                {isUpgrade && (
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-200">
                    Kunci Akun
                  </span>
                )}
              </div>
              <input
                type="email"
                value={form.email}
                disabled={isUpgrade}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="nama@email.com"
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.email ? "border-red-400" : "border-gray-200"
                } ${isUpgrade ? "bg-gray-50 text-gray-500 cursor-not-allowed" : ""} focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm font-semibold transition-all`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs font-bold mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700">
                  Nomor Telepon
                </label>
                {isUpgrade && (
                  <span className="text-[9px] font-bold uppercase tracking-wider text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-100">
                    Terisi Otomatis
                  </span>
                )}
              </div>
              <div className="flex">
                <span className="inline-flex items-center px-4 py-3 bg-gray-100 text-gray-600 rounded-l-xl border border-r-0 border-gray-200 text-sm font-bold">
                  +62
                </span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^0-9]/g, "") })}
                  placeholder="8123456789"
                  className={`flex-1 px-4 py-3 rounded-r-xl border ${
                    errors.phone ? "border-red-400" : "border-gray-200"
                  } focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm font-semibold transition-all`}
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-xs font-bold mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Password Fields (HIDDEN on upgrade mode) */}
            {!isUpgrade && (
              <>
                {/* Password */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="Minimal 6 karakter"
                      className={`w-full px-4 py-3 pr-12 rounded-xl border ${
                        errors.password ? "border-red-400" : "border-gray-200"
                      } focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm font-semibold transition-all`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      ) : (
                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                  {form.password && (
                    <div className="mt-1.5">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`h-1 flex-1 rounded-full transition-colors ${
                              level <= passwordStrength.level ? passwordStrength.color : "bg-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-[10px] font-semibold text-gray-500 mt-1">
                        Kekuatan: <span className={passwordStrength.level <= 1 ? "text-red-500 font-bold" : passwordStrength.level <= 2 ? "text-yellow-500 font-bold" : passwordStrength.level <= 3 ? "text-orange-500 font-bold" : "text-green-500 font-bold"}>{passwordStrength.label}</span>
                      </p>
                    </div>
                  )}
                  {errors.password && (
                    <p className="text-red-500 text-xs font-bold mt-1">{errors.password}</p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Konfirmasi Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={form.confirmPassword}
                      onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                      placeholder="Ulangi password"
                      className={`w-full px-4 py-3 pr-12 rounded-xl border ${
                        errors.confirmPassword ? "border-red-400" : "border-gray-200"
                      } focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm font-semibold transition-all`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      ) : (
                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-xs font-bold mt-1">{errors.confirmPassword}</p>
                  )}
                </div>
              </>
            )}

            {/* Role Selection (HIDDEN on upgrade mode - locked to hustler) */}
            {!isUpgrade && (
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Pilih Peran Akun
                </label>
                {/* 2-Column selector for Customer and Hustler only */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "customer", label: "Customer", icon: "👤" },
                    { value: "hustler", label: "Hustler", icon: "🏃‍♂️" },
                  ].map((role) => (
                    <label
                      key={role.value}
                      className={`relative flex flex-col items-center p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                        form.role === role.value
                          ? "border-[#FF6B00] bg-orange-50/50 shadow-sm"
                          : "border-gray-200 hover:border-orange-200"
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={role.value}
                        checked={form.role === role.value}
                        onChange={(e) => setForm({ ...form, role: e.target.value as RegisterForm["role"] })}
                        className="sr-only"
                      />
                      <span className="text-2xl mb-1">{role.icon}</span>
                      <span className={`text-xs font-bold ${form.role === role.value ? "text-orange-600" : "text-gray-600"}`}>
                        {role.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Hustler Specific Uploads (KTP and KTP+Selfie) */}
            {form.role === "hustler" && (
              <div className="space-y-4 pt-1">
                <div className="border-t border-gray-100 pt-3">
                  <h3 className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-2">Dokumen Identitas Hustler</h3>
                </div>

                {/* KTP Dropzone */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Foto KTP <span className="text-red-500 font-bold">*</span>
                  </label>
                  <label className={`group relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed cursor-pointer transition-all ${
                    ktpPhotoName 
                      ? "border-green-500 bg-green-50/20 text-green-700" 
                      : "border-gray-200 hover:border-[#FF6B00]/40 bg-gray-50/50"
                  }`}>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setKtpPhotoName(file.name);
                      }}
                      className="sr-only"
                    />
                    {ktpPhotoName ? (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <span className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-bold shadow-md shadow-green-500/10 animate-in zoom-in duration-200">✓</span>
                        <span className="text-xs font-bold text-gray-800 max-w-[280px] truncate">{ktpPhotoName}</span>
                        <span className="text-[10px] text-green-600 font-bold uppercase tracking-wider">Selesai diunggah - Klik untuk mengganti</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <svg className="w-8 h-8 text-gray-400 group-hover:text-[#FF6B00] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-xs font-bold text-gray-600 group-hover:text-orange-600 transition-colors">Unggah Foto KTP</span>
                        <span className="text-[9px] text-gray-400 font-semibold">Format JPG, PNG (maks. 5MB)</span>
                      </div>
                    )}
                  </label>
                  {errors.ktpPhoto && (
                    <p className="text-red-500 text-xs font-bold mt-1">{errors.ktpPhoto}</p>
                  )}
                </div>

                {/* Selfie KTP Dropzone */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Foto Selfie + Pegang KTP <span className="text-red-500 font-bold">*</span>
                  </label>
                  <label className={`group relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed cursor-pointer transition-all ${
                    ktpSelfiePhotoName 
                      ? "border-green-500 bg-green-50/20 text-green-700" 
                      : "border-gray-200 hover:border-[#FF6B00]/40 bg-gray-50/50"
                  }`}>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setKtpSelfiePhotoName(file.name);
                      }}
                      className="sr-only"
                    />
                    {ktpSelfiePhotoName ? (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <span className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-bold shadow-md shadow-green-500/10 animate-in zoom-in duration-200">✓</span>
                        <span className="text-xs font-bold text-gray-800 max-w-[280px] truncate">{ktpSelfiePhotoName}</span>
                        <span className="text-[10px] text-green-600 font-bold uppercase tracking-wider">Selesai diunggah - Klik untuk mengganti</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <svg className="w-8 h-8 text-gray-400 group-hover:text-[#FF6B00] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span className="text-xs font-bold text-gray-600 group-hover:text-orange-600 transition-colors">Unggah Foto KTP + Wajah (Selfie)</span>
                        <span className="text-[9px] text-gray-400 font-semibold">Format JPG, PNG (maks. 5MB)</span>
                      </div>
                    )}
                  </label>
                  {errors.ktpSelfiePhoto && (
                    <p className="text-red-500 text-xs font-bold mt-1">{errors.ktpSelfiePhoto}</p>
                  )}
                </div>
              </div>
            )}

            {/* Terms of Service */}
            <div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.termsAccepted}
                  onChange={(e) => setForm({ ...form, termsAccepted: e.target.checked })}
                  className={`mt-1 w-4 h-4 rounded border-2 ${errors.termsAccepted ? "border-red-400" : "border-gray-300"} accent-orange-500 shrink-0`}
                />
                <span className="text-xs font-semibold text-gray-600 leading-snug">
                  Saya menyetujui{" "}
                  <Link href="#" className="text-[#FF6B00] font-bold hover:underline">Syarat & Ketentuan</Link>
                  {" "}serta{" "}
                  <Link href="#" className="text-[#FF6B00] font-bold hover:underline">Kebijakan Privasi</Link>
                  {" "}SATSET.
                </span>
              </label>
              {errors.termsAccepted && (
                <p className="text-red-500 text-xs font-bold mt-1">{errors.termsAccepted}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-[#FF6B00] hover:bg-[#E56000] disabled:bg-orange-300 text-white font-bold text-sm rounded-xl transition-transform active:scale-[0.98] shadow-md shadow-orange-500/10 flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Memproses...</span>
                </>
              ) : (
                <span>{isUpgrade ? "Upgrade Sekarang" : "Daftar Akun"}</span>
              )}
            </button>
          </form>

          {/* Alternative login/upgrade option footer links */}
          {!isUpgrade ? (
            <p className="text-center mt-6 text-xs font-semibold text-gray-500">
              Sudah punya akun?{" "}
              <Link href="/login" className="text-[#FF6B00] font-extrabold hover:text-[#E56000]">
                Masuk
              </Link>
            </p>
          ) : (
            <p className="text-center mt-6 text-xs font-semibold text-gray-500">
              Batal melakukan upgrade?{" "}
              <Link href="/profile" className="text-gray-700 font-extrabold hover:text-gray-900">
                Kembali ke Profil
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <RegisterPageContent />
    </Suspense>
  );
}