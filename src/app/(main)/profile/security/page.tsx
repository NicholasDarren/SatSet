"use client"

import { useState } from "react"
import Link from "next/link"
import { z } from "zod"
import { MainNavbar } from "@/components/layout"

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  address: z.string().min(10, "Address must be at least 10 characters"),
})

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
})

type ProfileForm = z.infer<typeof profileSchema>
type ChangePasswordForm = z.infer<typeof changePasswordSchema>

export default function SecurityAccountPage() {
  const [profile, setProfile] = useState<ProfileForm>({
    name: "Budi Santoso",
    email: "budi.santoso@email.com",
    phone: "8123456789",
    address: "Jl. Merdeka No. 123, Jakarta Selatan, DKI Jakarta 12345",
  })
  const [profileErrors, setProfileErrors] = useState<Partial<Record<keyof ProfileForm, string>>>({})
  const [isEditing, setIsEditing] = useState(false)

  const [passwordForm, setPasswordForm] = useState<ChangePasswordForm>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [passwordErrors, setPasswordErrors] = useState<Partial<Record<keyof ChangePasswordForm, string>>>({})
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [isSavingProfile, setIsSavingProfile] = useState(false)

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setProfileErrors({})

    const result = profileSchema.safeParse(profile)
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ProfileForm, string>> = {}
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof ProfileForm
        fieldErrors[field] = err.message
      })
      setProfileErrors(fieldErrors)
      return
    }

    setIsSavingProfile(true)
    setTimeout(() => {
      setIsSavingProfile(false)
      setIsEditing(false)
    }, 1000)
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordErrors({})

    const result = changePasswordSchema.safeParse(passwordForm)
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ChangePasswordForm, string>> = {}
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof ChangePasswordForm
        fieldErrors[field] = err.message
      })
      setPasswordErrors(fieldErrors)
      return
    }

    setIsChangingPassword(true)
    setTimeout(() => {
      setIsChangingPassword(false)
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" })
    }, 1000)
  }

  const handleDeleteAccount = () => {
    const confirmed = window.confirm("Are you sure you want to delete your account? This action cannot be undone.")
    if (confirmed) {
      console.log("Delete account clicked")
    }
  }

  const EyeIcon = ({ show }: { show: boolean }) => show ? (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  ) : (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  )

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* ============ HEADER — edge-to-edge ============ */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/profile" className="text-[#FF6B00]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Security & Account</h1>
        </div>
      </header>

      {/* ============ MAIN CONTENT AREA — with side decorations ============ */}
      <div className="relative">
        {/* ===== LEFT decorative assets (lg only) ===== */}
        <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -left-16 top-[30%] w-44 h-44 rounded-full border-[3px] border-[#FF6B00]/15" />
          <svg className="absolute left-6 top-[50%] opacity-20" width="70" height="100" viewBox="0 0 70 100">
            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((y) => (
              <line key={y} x1="0" y1={y} x2="60" y2={y + 12} stroke="#FF6B00" strokeWidth="2.5" />
            ))}
          </svg>
          <div className="absolute left-12 top-[25%] w-5 h-5 rounded-full bg-[#FF6B00]/15" />
          <div className="absolute -left-8 top-[65%] w-24 h-24 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ===== RIGHT decorative assets (lg only) ===== */}
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
          <svg className="absolute right-8 top-[45%] opacity-10" width="36" height="36" viewBox="0 0 36 36">
            <polygon points="18,2 34,34 2,34" fill="none" stroke="#FF6B00" strokeWidth="2.5" />
          </svg>
          <div className="absolute -right-6 top-[70%] w-20 h-20 rounded-full bg-[#FF6B00]/5" />
        </div>

        {/* ============ CONSTRAINED CONTENT COLUMN ============ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20 py-6">

          {/* Profile Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Profile Info */}
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-5">Edit Profile</h3>

                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FF914D] flex items-center justify-center">
                      <span className="text-3xl font-bold text-white">
                        {profile.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#FF6B00] rounded-full flex items-center justify-center text-white hover:bg-[#E05E00] transition-colors shadow-sm">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">{profile.name}</h2>
                    <p className="text-gray-500 text-sm">{profile.email}</p>
                  </div>
                </div>

                {/* Profile Form */}
                <form onSubmit={handleProfileSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      disabled={!isEditing}
                      className={`w-full px-4 py-3 rounded-xl border ${profileErrors.name ? "border-red-400" : "border-gray-200"} ${isEditing ? "focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none bg-white" : "bg-gray-50"} disabled:text-gray-500 transition-all`}
                    />
                    {profileErrors.name && <p className="text-red-500 text-sm mt-1">{profileErrors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      disabled={!isEditing}
                      className={`w-full px-4 py-3 rounded-xl border ${profileErrors.email ? "border-red-400" : "border-gray-200"} ${isEditing ? "focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none bg-white" : "bg-gray-50"} disabled:text-gray-500 transition-all`}
                    />
                    {profileErrors.email && <p className="text-red-500 text-sm mt-1">{profileErrors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-4 py-3 bg-gray-100 text-gray-600 rounded-l-xl border border-r-0 border-gray-200 text-sm">+62</span>
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value.replace(/[^0-9]/g, "") })}
                        disabled={!isEditing}
                        className={`flex-1 px-4 py-3 rounded-r-xl border ${profileErrors.phone ? "border-red-400" : "border-gray-200"} ${isEditing ? "focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none bg-white" : "bg-gray-50"} disabled:text-gray-500 transition-all`}
                      />
                    </div>
                    {profileErrors.phone && <p className="text-red-500 text-sm mt-1">{profileErrors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Address</label>
                    <textarea
                      value={profile.address}
                      onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                      disabled={!isEditing}
                      rows={3}
                      className={`w-full px-4 py-3 rounded-xl border ${profileErrors.address ? "border-red-400" : "border-gray-200"} ${isEditing ? "focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none bg-white" : "bg-gray-50"} disabled:text-gray-500 resize-none transition-all`}
                    />
                    {profileErrors.address && <p className="text-red-500 text-sm mt-1">{profileErrors.address}</p>}
                  </div>

                  <div className="flex gap-3 pt-4">
                    {!isEditing ? (
                      <button
                        type="button"
                        onClick={() => setIsEditing(true)}
                        className="flex-1 py-3 bg-[#FF6B00] hover:bg-[#E05E00] text-white font-semibold rounded-xl transition-all shadow-sm active:scale-95"
                      >
                        Edit Profile
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setIsEditing(false)}
                          className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSavingProfile}
                          className="flex-1 py-3 bg-[#FF6B00] hover:bg-[#E05E00] disabled:bg-orange-300 text-white font-semibold rounded-xl transition-all active:scale-95"
                        >
                          {isSavingProfile ? "Saving..." : "Save"}
                        </button>
                      </>
                    )}
                  </div>
                </form>
              </div>
            </div>

            {/* Right Column - Password & Danger Zone */}
            <div className="space-y-6">
              {/* Change Password Card */}
              <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h3>
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Password</label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        value={passwordForm.currentPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                        placeholder="Enter current password"
                        className={`w-full px-4 py-3 pr-12 rounded-xl border ${passwordErrors.currentPassword ? "border-red-400" : "border-gray-200"} focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all`}
                      />
                      <button type="button" onClick={() => setShowCurrentPassword(!showCurrentPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        <EyeIcon show={showCurrentPassword} />
                      </button>
                    </div>
                    {passwordErrors.currentPassword && <p className="text-red-500 text-sm mt-1">{passwordErrors.currentPassword}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">New Password</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? "text" : "password"}
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                        placeholder="At least 6 characters"
                        className={`w-full px-4 py-3 pr-12 rounded-xl border ${passwordErrors.newPassword ? "border-red-400" : "border-gray-200"} focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all`}
                      />
                      <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        <EyeIcon show={showNewPassword} />
                      </button>
                    </div>
                    {passwordErrors.newPassword && <p className="text-red-500 text-sm mt-1">{passwordErrors.newPassword}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm Password</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                        placeholder="Repeat new password"
                        className={`w-full px-4 py-3 pr-12 rounded-xl border ${passwordErrors.confirmPassword ? "border-red-400" : "border-gray-200"} focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all`}
                      />
                      <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        <EyeIcon show={showConfirmPassword} />
                      </button>
                    </div>
                    {passwordErrors.confirmPassword && <p className="text-red-500 text-sm mt-1">{passwordErrors.confirmPassword}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isChangingPassword}
                    className="w-full py-3 bg-[#FF6B00] hover:bg-[#E05E00] disabled:bg-orange-300 text-white font-semibold rounded-xl transition-all active:scale-95 shadow-sm"
                  >
                    {isChangingPassword ? "Processing..." : "Change Password"}
                  </button>
                </form>
              </div>

              {/* Danger Zone */}
              <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Danger Zone</h3>
                <button
                  onClick={handleDeleteAccount}
                  className="w-full py-3 px-4 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <MainNavbar activeTab="profile" />
    </div>
  )
}
