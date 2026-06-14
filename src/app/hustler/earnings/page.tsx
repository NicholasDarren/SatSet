"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Wallet, 
  TrendingUp, 
  ArrowUpRight, 
  CheckCircle2, 
  Calendar, 
  DollarSign, 
  Star,
  Award
} from "lucide-react";
import { MainNavbar } from "@/components/layout";
import { useAuthStore } from "@/store";

// Mock data for deliveries completed by this Hustler
const mockTransactions = [
  {
    id: "ORD-20260431-002",
    customerName: "Greg",
    type: "Beverages",
    amount: 15000,
    date: "Today, 14:20",
    status: "Completed",
    color: "#FF8A00",
    bgColor: "#FFF5EB",
  },
];

export default function EarningsPage() {
  const router = useRouter();
  const { user, isHustlerMode } = useAuthStore();

  // Withdraw simulation states
  const [balance, setBalance] = useState(285000);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && (!isHustlerMode || user?.role !== "hustler")) {
      router.push("/profile");
    }
  }, [mounted, isHustlerMode, user, router]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleWithdrawClick = () => {
    if (balance <= 0) {
      setToastMessage("Saldo Anda kosong!");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
      return;
    }
    setIsWithdrawModalOpen(true);
  };

  const handleConfirmWithdraw = () => {
    setIsWithdrawing(true);
    setTimeout(() => {
      setIsWithdrawing(false);
      setIsWithdrawModalOpen(false);
      setBalance(0);
      setToastMessage("Pencairan saldo berhasil dikirim ke rekening Anda!");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  // Redirect if not in Hustler Mode
  if (!mounted || !isHustlerMode || user?.role !== "hustler") {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* ============ HEADER ============ */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/home")}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Back"
            >
              <ArrowLeft className="w-6 h-6 text-gray-800" />
            </button>
            <h1 className="text-lg font-bold text-gray-900">Pendapatan Hustler</h1>
          </div>
          <span className="text-[10px] font-bold bg-green-50 text-green-600 px-2.5 py-1 rounded-full border border-green-200 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Dompet Aktif
          </span>
        </div>
      </header>

      {/* ============ MAIN CONTENT AREA ============ */}
      <div className="relative">
        {/* Side decorations */}
        <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -left-16 top-[30%] w-44 h-44 rounded-full border-[3px] border-[#FF6B00]/15" />
          <div className="absolute left-12 top-[25%] w-5 h-5 rounded-full bg-[#FF6B00]/15" />
        </div>
        <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-[calc((100vw-64rem)/2)] pointer-events-none select-none z-10" aria-hidden="true">
          <div className="absolute -right-10 top-[18%] w-36 h-36 rounded-full border-[3px] border-[#FF6B00]/12" />
          <div className="absolute right-16 top-[28%] w-8 h-8 rounded-full bg-[#FF6B00]/10" />
        </div>

        {/* Constrained column */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6 relative z-20">

          {/* ===== SALDO DOMPET CARD ===== */}
          <div className="relative bg-gradient-to-br from-[#FF6B00] to-[#FF914D] rounded-3xl p-6 text-white shadow-xl shadow-orange-500/15 overflow-hidden">
            {/* Background design accents */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-white opacity-10 rounded-full -mr-12 -mt-12 blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-12 w-28 h-28 bg-white opacity-5 rounded-full -ml-8 -mb-8 blur-xl pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative z-10">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-white/90">
                  <Wallet className="w-5 h-5 opacity-90" />
                  <span className="text-xs font-bold uppercase tracking-wider">Saldo Yang Bisa Ditarik</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-none">
                  {formatCurrency(balance)}
                </h2>
                <p className="text-[10px] text-orange-50/80 font-semibold mt-1">
                  *Dana ditransfer langsung ke rekening bank terdaftar Anda
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <button
                  onClick={handleWithdrawClick}
                  disabled={balance <= 0}
                  className={`flex items-center gap-1.5 px-6 py-3.5 rounded-2xl text-sm font-extrabold shadow-lg transition-all active:scale-95 ${
                    balance > 0
                      ? "bg-white text-[#FF6B00] hover:bg-orange-50 shadow-black/10"
                      : "bg-white/30 text-white/70 cursor-not-allowed shadow-none"
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  <span>Tarik Saldo</span>
                </button>
              </div>
            </div>
          </div>

          {/* ===== PERIOD STATS STATISTIK ===== */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-2xl p-4 border border-[#E5E5E5] shadow-sm text-center space-y-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Hari Ini</span>
              <p className="text-lg font-black text-gray-900">Rp 150k</p>
              <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-green-500 bg-green-50 px-1.5 py-0.5 rounded">
                <CheckCircle2 className="w-2.5 h-2.5" /> 4 Order
              </span>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#E5E5E5] shadow-sm text-center space-y-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Minggu Ini</span>
              <p className="text-lg font-black text-gray-900">Rp 750k</p>
              <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded">
                <TrendingUp className="w-2.5 h-2.5" /> 20 Order
              </span>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#E5E5E5] shadow-sm text-center space-y-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Bulan Ini</span>
              <p className="text-lg font-black text-[#FF6B00]">Rp 3.0M</p>
              <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-blue-500 bg-blue-50 px-1.5 py-0.5 rounded">
                <Award className="w-2.5 h-2.5" /> 80 Order
              </span>
            </div>
          </div>

          {/* ===== TRANSACTION LIST RIWAYAT ===== */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-base">Riwayat Transaksi</h3>
              <span className="text-xs font-semibold text-gray-500 flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1 rounded-full shadow-sm">
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                Semua Periode
              </span>
            </div>

            <div className="bg-white rounded-3xl border border-[#E5E5E5] shadow-sm overflow-hidden divide-y divide-gray-100">
              {mockTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-4 hover:bg-gray-50/50 transition-colors gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Icon Category badge */}
                    <div 
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-bold"
                      style={{ backgroundColor: tx.bgColor, color: tx.color }}
                    >
                      {tx.type === "Food" && "🍔"}
                      {tx.type === "Package" && "📦"}
                      {tx.type === "Print" && "🖨️"}
                      {tx.type === "Beverages" && "☕"}
                      {tx.type === "Custom" && "✏️"}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-black text-gray-900 text-sm">{tx.id}</span>
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 uppercase tracking-wide">
                          {tx.type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">Pemesan: <span className="font-semibold text-gray-700">{tx.customerName}</span></p>
                      <p className="text-[10px] text-[#9E9E9E] mt-0.5">{tx.date}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-green-600 font-extrabold text-sm block">
                      +{formatCurrency(tx.amount).replace("Rp", "").trim()}
                    </span>
                    <span className="text-[9px] font-bold text-green-500 bg-green-50 px-1.5 py-0.5 rounded border border-green-200/40">
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* ============ BOTTOM NAVIGATION ============ */}
      <MainNavbar activeTab="pendapatan" />

      {/* ============ WITHDRAW CONFIRM MODAL ============ */}
      {isWithdrawModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            onClick={() => !isWithdrawing && setIsWithdrawModalOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
          />

          <div className="relative bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-gray-100 transform scale-100 transition-all duration-300 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Icon banner */}
            <div className="w-14 h-14 bg-orange-50 text-[#FF6B00] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
              <DollarSign className="w-7 h-7 animate-pulse" />
            </div>

            {/* Title & info */}
            <h3 className="text-lg font-bold text-gray-900 text-center mb-1">
              Tarik Saldo Pendapatan
            </h3>
            <p className="text-sm text-gray-500 text-center mb-6 leading-relaxed">
              Apakah Anda ingin menarik saldo sebesar <span className="font-black text-[#FF6B00]">{formatCurrency(balance)}</span> ke rekening bank terdaftar Anda? Proses transfer membutuhkan waktu 1-3 menit.
            </p>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                disabled={isWithdrawing}
                onClick={() => setIsWithdrawModalOpen(false)}
                className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold rounded-2xl transition-all duration-200 active:scale-95 disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isWithdrawing}
                onClick={handleConfirmWithdraw}
                className="flex-1 py-3 px-4 bg-[#FF6B00] hover:bg-[#E56000] text-white text-sm font-bold rounded-2xl transition-all duration-200 active:scale-95 shadow-md shadow-orange-500/20 disabled:opacity-80 flex items-center justify-center gap-1.5"
              >
                {isWithdrawing ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Memproses...</span>
                  </>
                ) : (
                  <span>Tarik Dana</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============ TOAST NOTIFICATION ============ */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3.5 px-6 rounded-2xl shadow-xl font-bold text-sm z-50 flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
