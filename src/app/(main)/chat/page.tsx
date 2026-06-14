"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Search, 
  MessageSquare, 
  ChevronRight, 
  Filter, 
  Check, 
  CheckCheck,
  User,
  Plus
} from "lucide-react";
import { MainNavbar } from "@/components/layout";
import { useAuthStore } from "@/store";

export default function ChatListPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [chats, setChats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, token, isHustlerMode } = useAuthStore();

  useEffect(() => {
    if (!user?.id) return;

    const fetchChats = async () => {
      try {
        setLoading(true);
        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
        headers['x-user-id'] = user.id;
        headers['x-user-role'] = user.role;

        const mode = isHustlerMode ? 'hustler' : 'customer';
        const res = await fetch(`/api/chat?mode=${mode}`, { headers });
        const json = await res.json();
        if (json.success) {
          setChats(json.data || []);
        }
      } catch (err) {
        console.error("Failed to fetch chat list:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchChats();
  }, [user?.id, isHustlerMode, token]);

  // Filter based on search query
  const filteredChats = chats.filter(
    (chat) =>
      chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-28">
      {/* ============ HEADER ============ */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">Pesan Obrolan</h1>
            <span className="text-xs font-bold bg-orange-50 text-orange-500 px-3 py-1 rounded-full border border-orange-100 flex items-center gap-1 shadow-sm">
              <MessageSquare className="w-3.5 h-3.5" />
              {chats.reduce((acc, curr) => acc + curr.unread, 0)} Unread
            </span>
          </div>

          {/* Search Input bar */}
          <div className="relative bg-gray-100 rounded-2xl px-4 py-3.5 border-2 border-transparent focus-within:border-[#FF6B00] focus-within:bg-white transition-all shadow-sm flex items-center gap-2">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nama pemesan, nomor order, pesan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full outline-none text-sm font-bold bg-transparent text-[#1A1A1A] placeholder:text-gray-400 placeholder:font-medium"
            />
          </div>
        </div>
      </header>

      {/* ============ MAIN CONTENT AREA ============ */}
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

        {/* Constrained layout */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 relative z-20">
          <div className="space-y-4">
            
            {/* Chats list */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-3xl border border-[#E5E5E5] shadow-sm animate-fade-in">
                <div className="w-8 h-8 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-xs text-gray-500 font-semibold">Memuat obrolan...</p>
              </div>
            ) : (
              <>
                {filteredChats.map((chat) => (
                  <Link 
                    key={chat.orderId} 
                    href={`/chat/${chat.orderId}`}
                    className="block bg-white rounded-3xl border border-[#E5E5E5] shadow-sm hover:shadow-md hover:border-orange-200/50 p-4.5 transition-all duration-200"
                  >
                    <div className="flex items-center gap-4">
                      {/* Styled Avatar gradient */}
                      <div className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${chat.color} flex items-center justify-center text-white text-lg font-bold shrink-0 shadow-md shadow-black/5`}>
                        {chat.avatar}
                      </div>

                      {/* Chat Info */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <h3 className="font-extrabold text-sm text-[#1A1A1A] truncate leading-tight">
                          {chat.name}
                        </h3>

                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded tracking-wide font-mono shrink-0">
                            {chat.orderId}
                          </span>
                          <span className="text-[9px] font-bold text-[#FF6B00] bg-orange-50 px-1.5 py-0.5 rounded border border-orange-100 shrink-0">
                            {chat.type}
                          </span>
                        </div>

                        {/* Preview of last message with checks */}
                        <div className="flex items-center gap-1.5 pt-0.5">
                          {chat.unread === 0 && chat.lastMessage !== "Belum ada pesan" && (
                            <CheckCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          )}
                          <p className={`text-xs truncate ${
                            chat.unread > 0 ? "text-gray-900 font-extrabold" : "text-gray-500 font-medium"
                          }`}>
                            {chat.lastMessage}
                          </p>
                        </div>
                      </div>

                      {/* Right Action Section: Time & Status Indicator */}
                      <div className="flex flex-col items-end justify-center gap-2 shrink-0 self-stretch">
                        <span className="text-[10px] font-bold text-[#9E9E9E] whitespace-nowrap">
                          {chat.time}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {chat.unread > 0 && (
                            <span className="w-6 h-6 rounded-full bg-[#FF6B00] text-white text-[11px] font-black flex items-center justify-center shadow-lg shadow-orange-500/20 shrink-0">
                              {chat.unread}
                            </span>
                          )}
                          <ChevronRight className="w-4 h-4 text-[#9E9E9E]" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}

                {/* Empty State */}
                {filteredChats.length === 0 && (
                  <div className="bg-white rounded-3xl p-12 text-center border border-[#E5E5E5] shadow-sm flex flex-col items-center justify-center space-y-3">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 shadow-inner">
                      <MessageSquare className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-base">Tidak Ada Obrolan Aktif</h3>
                    <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                      {searchQuery 
                        ? `Tidak ditemukan hasil obrolan yang cocok dengan kata pencarian "${searchQuery}".` 
                        : "Saat ini Anda tidak memiliki percakapan aktif yang terkait dengan pesanan pengantaran."}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* ============ BOTTOM NAVIGATION ============ */}
      <MainNavbar activeTab="pesan" />
    </div>
  );
}
