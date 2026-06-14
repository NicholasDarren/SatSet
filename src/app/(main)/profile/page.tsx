"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MainNavbar } from "@/components/layout";
import { useAuthStore } from "@/store";

const menuItems = [
  {
    id: "wishlist",
    label: "Wishlist",
    description: "Your saved merchants & items",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    color: "#FF6B00",
    href: "/wishlist",
  },
  {
    id: "promo",
    label: "Promo",
    description: "Available vouchers & offers",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
    color: "#FFB800",
    href: "#",
  },
  {
    id: "security",
    label: "Security & Account",
    description: "Edit profile, password & more",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    color: "#3B82F6",
    href: "/profile/security",
  },
  {
    id: "hustler",
    label: "Become a Hustler",
    description: "Start earning by delivering orders",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    color: "#10B981",
    href: "#",
  },
];

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout, isHustlerMode, setHustlerMode, setUser } = useAuthStore();
  const [hasActiveOrder, setHasActiveOrder] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isSwitching, setIsSwitching] = useState(false);

  // Check if there are active/ongoing orders
  useEffect(() => {
    if (!user?.id) return
    fetch(`/api/orders?userId=${user.id}&status=ACTIVE`)
      .then(r => r.json())
      .then(json => {
        setHasActiveOrder((json.data?.orders?.length ?? 0) > 0)
      })
      .catch(() => setHasActiveOrder(false))
  }, [user?.id])

  // Redirect if in Hustler Mode
  useEffect(() => {
    if (isHustlerMode && user?.role === "hustler") {
      router.push("/hustler/profile");
    }
  }, [isHustlerMode, user, router]);

  // Dynamic user data from Zustand authStore
  const userName = user?.name || "Budi Santoso";
  const userEmail = user?.email || "budi.santoso@email.com";
  const userPhone = user?.phone || "+62 812 3456 789";
  const userAvatarInitial = userName.charAt(0).toUpperCase();
  const isUserHustler = user?.role === "hustler";

  const handleToggleOnline = () => {
    if (hasActiveOrder) {
      setToastMessage("Tidak dapat berpindah mode saat ada pesanan aktif");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }
    const newStatus = !isHustlerMode;
    setIsSwitching(true);
    
    setTimeout(() => {
      setHustlerMode(newStatus);
      if (newStatus) {
        router.push("/hustler/home");
      } else {
        router.push("/home");
      }
    }, 1500);
  };

  const handleBecomeHustler = () => {
    if (!user) return;
    router.push("/register?upgrade=hustler");
  };

  const handleLogoutConfirm = () => {
    setIsLogoutModalOpen(false);
    logout();
    router.push("/login");
  };

  if (isSwitching) {
    return (
      <div className="fixed inset-0 z-50 bg-[#F5F5F5] flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-300">
        <div className="relative mb-6">
          <div className="w-20 h-20 bg-[#FF6B00]/10 rounded-full animate-ping absolute inset-0" />
          <div className="w-20 h-20 bg-gradient-to-br from-[#FF6B00] to-[#FF914D] rounded-full flex items-center justify-center relative shadow-lg shadow-orange-500/20">
            <svg
              className="w-10 h-10 text-white animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </div>
        </div>
        <h2 className="text-xl font-bold text-gray-900 animate-pulse">
          Menyiapkan Halaman Hustler...
        </h2>
        <p className="text-sm text-gray-500 max-w-xs mt-2 leading-relaxed">
          Harap tunggu sebentar, kami sedang mempersiapkan dasbor Hustler Anda.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* ============ HEADER — edge-to-edge ============ */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <h1 className="text-lg font-semibold text-gray-900">Profile</h1>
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20 py-6 space-y-6">

          {/* ===== USER CARD ===== */}
          <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FF914D] flex items-center justify-center shrink-0">
                  <span className="text-2xl font-bold text-white">{userAvatarInitial}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-[#1A1A1A] truncate">{userName}</h2>
                    {/* Status Indicator Dot */}
                    {isUserHustler && (
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors duration-300 ${isHustlerMode ? 'bg-green-500 shadow-sm shadow-green-500/50' : 'bg-gray-300'}`} />
                    )}
                  </div>
                  <p className="text-sm text-[#6B7280] truncate">{userEmail}</p>
                  <p className="text-xs text-[#9E9E9E] mt-0.5">{userPhone}</p>
                </div>
              </div>
              
              {isUserHustler && (
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  {/* Information about Hustler Login */}
                  <span className="text-[10px] font-bold tracking-wider text-orange-500 uppercase bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200/50">
                    {isHustlerMode ? "Hustler Mode" : "User Mode"}
                  </span>

                  {/* On/Off Switch Toggle (Icon Only) */}
                  <button
                    type="button"
                    onClick={handleToggleOnline}
                    className="relative focus:outline-none transition-transform duration-150 active:scale-90"
                    aria-label="Toggle Availability"
                  >
                    {isHustlerMode ? (
                      <svg className="w-11 h-6.5 text-[#FF6B00]" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="40" height="24" rx="12" fill="#FF6B00" />
                        <circle cx="28" cy="12" r="8" fill="white" />
                      </svg>
                    ) : (
                      <svg className="w-11 h-6.5 text-gray-300" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="40" height="24" rx="12" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="1" />
                        <circle cx="12" cy="12" r="8" fill="white" />
                      </svg>
                    )}
                  </button>
                  
                  <span className={`text-[10px] font-semibold transition-colors duration-200 ${isHustlerMode ? 'text-green-500' : 'text-gray-400'}`}>
                    {isHustlerMode ? "Online" : "Offline"}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* ===== MENU OPTIONS ===== */}
          <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
            {menuItems
              .filter((item) => !(item.id === "hustler" && isUserHustler))
              .map((item, index, filteredArr) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    if (item.id === "hustler") {
                      e.preventDefault();
                      handleBecomeHustler();
                    }
                  }}
                  className={`flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors ${
                    index < filteredArr.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${item.color}15`, color: item.color }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-[#1A1A1A]">{item.label}</h4>
                    <p className="text-xs text-[#9E9E9E] mt-0.5">{item.description}</p>
                  </div>
                  <svg className="w-4 h-4 text-[#9E9E9E] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}

            {/* Logout — separate style */}
            <button
              onClick={() => setIsLogoutModalOpen(true)}
              className="w-full flex items-center gap-4 px-5 py-4 hover:bg-red-50/50 transition-colors border-t border-gray-100 group"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-red-50 text-red-500 transition-colors group-hover:bg-red-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </div>
              <div className="flex-1 min-w-0 text-left">
                <h4 className="text-sm font-semibold text-red-500">Logout</h4>
                <p className="text-xs text-red-400 mt-0.5">Sign out of your account</p>
              </div>
            </button>
          </div>

          {/* ===== APP VERSION ===== */}
          <p className="text-center text-xs text-[#9E9E9E] pt-2">SATSET v2.1.0</p>

        </div>
      </div>

      {/* ============ BOTTOM NAVIGATION ============ */}
      <MainNavbar activeTab="profile" />

      {/* ============ CUSTOM BEAUTIFUL LOGOUT MODAL ============ */}
      {isLogoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with elegant blur */}
          <div 
            onClick={() => setIsLogoutModalOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
          />

          {/* Modal Container */}
          <div className="relative bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-gray-100 transform scale-100 transition-all duration-300 animate-in fade-in zoom-in-95 duration-200">
            {/* Warning Icon Banner */}
            <div className="w-14 h-14 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </div>

            {/* Title & Desc */}
            <h3 className="text-lg font-bold text-gray-900 text-center mb-1">
              Keluar dari Akun?
            </h3>
            <p className="text-sm text-gray-500 text-center mb-6 leading-relaxed">
              Apakah Anda yakin ingin keluar dari akun SATSET Anda? Anda harus masuk kembali untuk membuat pesanan.
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsLogoutModalOpen(false)}
                className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold rounded-2xl transition-all duration-200 active:scale-95 shadow-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleLogoutConfirm}
                className="flex-1 py-3 px-4 bg-red-500 hover:bg-red-600 text-white text-sm font-bold rounded-2xl transition-all duration-200 active:scale-95 shadow-md shadow-red-500/20"
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============ TOAST NOTIFICATION ============ */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3.5 px-6 rounded-2xl shadow-xl font-bold text-sm z-50 flex items-center gap-2.5 animate-in fade-in slide-in-from-top-4 duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
