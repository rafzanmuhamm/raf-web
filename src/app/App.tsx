import { useState, useMemo, createContext, useContext, useRef } from "react";
import {
  LayoutDashboard,
  Info,
  ShieldCheck,
  HelpCircle,
  Search,
  LogOut,
  BookOpen,
  Lock,
  User,
  Archive,
  ChevronRight,
  Edit3,
  X,
  Check,
  Menu,
  PanelLeftClose,
  Plus,
  Trash2,
  Key,
  MapPin,
  Cpu,
  Eye,
  EyeOff,
  UserCheck,
  Clock,
  TrendingUp,
  AlertCircle,
  Users,
  UserPlus,
  Sun,
  Moon,
} from "lucide-react";

const FONT_SANS = "'Plus Jakarta Sans', sans-serif";
const FONT_MONO = "'JetBrains Mono', monospace";

// ─── Theme ───────────────────────────────────────────────────────────────────

const darkTheme = {
  pageBg:      "#070d1a",
  headerBg:    "#0a1020",
  sidebarBg:   "#0a1020",
  sidebarBorder: "rgba(255,255,255,0.06)",
  cardBg:      "#0e1628",
  inputBg:     "#141f35",
  secondaryBg: "#141f35",
  text:        "#e4ecf7",
  muted:       "#6b82a8",
  border:      "rgba(255,255,255,0.07)",
  innerBorder: "rgba(255,255,255,0.05)",
  rowHover:    "rgba(255,255,255,0.025)",
  accent:      "#c9a84c",
  accentFg:    "#070d1a",
  accentBg:    "rgba(201,168,76,0.12)",
  accentBorder:"rgba(201,168,76,0.2)",
  green:       "#22c55e",
  red:         "#e05252",
};

const lightTheme = {
  pageBg:      "#f0f4fb",
  headerBg:    "#0e1e36",
  sidebarBg:   "#0e1e36",
  sidebarBorder: "rgba(255,255,255,0.08)",
  cardBg:      "#ffffff",
  inputBg:     "#eef2f8",
  secondaryBg: "#eef2f8",
  text:        "#0d1b2e",
  muted:       "#5a7090",
  border:      "rgba(0,0,0,0.09)",
  innerBorder: "rgba(0,0,0,0.06)",
  rowHover:    "rgba(0,0,0,0.025)",
  accent:      "#b8922e",
  accentFg:    "#ffffff",
  accentBg:    "rgba(184,146,46,0.12)",
  accentBorder:"rgba(184,146,46,0.25)",
  green:       "#16a34a",
  red:         "#dc2626",
};

type AppTheme = typeof darkTheme;
const ThemeCtx = createContext<AppTheme>(darkTheme);
const useTheme = () => useContext(ThemeCtx);

// ─── Types ───────────────────────────────────────────────────────────────────

type BookStatus = "ada" | "diambil";

interface BookEntry {
  id: number;
  nama: string;
  rak: string;
  nfcKey: string;
  status: BookStatus;
  pengambil?: string;
  tarikhAmbil?: string;
}

interface VisitorEntry {
  id: number;
  nama: string;
  username: string;
  password: string;
  tarikhDaftar: string;
}

type NavPage = "dashboard" | "about" | "admin" | "help";

// ─── Initial Data ─────────────────────────────────────────────────────────────

const initialBooks: BookEntry[] = [
  { id: 1,  nama: "Pengurusan Rekod Awam",          rak: "RAK-A1", nfcKey: "04:A3:2F:1B", status: "diambil", pengambil: "Ali bin Abu",           tarikhAmbil: "2024-07-02 08:00" },
  { id: 2,  nama: "Undang-Undang Malaysia Jilid 1", rak: "RAK-A2", nfcKey: "04:B7:9C:3E", status: "diambil", pengambil: "Ahmad bin Zulkifli",     tarikhAmbil: "2024-07-01 09:15" },
  { id: 3,  nama: "Sistem Fail Pejabat 2019",       rak: "RAK-A3", nfcKey: "04:C1:4D:7A", status: "ada" },
  { id: 4,  nama: "Panduan Arkib Negara",           rak: "RAK-B1", nfcKey: "04:D5:8E:2C", status: "ada" },
  { id: 5,  nama: "Prosedur Operasi Standard",      rak: "RAK-B2", nfcKey: "04:E9:0F:5B", status: "diambil", pengambil: "Siti Nur Aisyah",         tarikhAmbil: "2024-07-01 10:32" },
  { id: 6,  nama: "Manual Pengurusan Aset",         rak: "RAK-B3", nfcKey: "04:F2:6A:9D", status: "ada" },
  { id: 7,  nama: "Laporan Tahunan 2023",           rak: "RAK-C1", nfcKey: "04:11:3B:8F", status: "diambil", pengambil: "Mohd Faiz Harun",         tarikhAmbil: "2024-06-30 14:05" },
  { id: 8,  nama: "Garis Panduan Keselamatan",      rak: "RAK-C2", nfcKey: "04:22:7C:4E", status: "ada" },
  { id: 9,  nama: "Buku Peraturan Kewangan",        rak: "RAK-C3", nfcKey: "04:33:1D:0A", status: "ada" },
  { id: 10, nama: "Fail Projek Infrastruktur",      rak: "RAK-D1", nfcKey: "04:44:5E:6B", status: "diambil", pengambil: "Nurul Huda bt Ramli",     tarikhAmbil: "2024-06-29 08:50" },
  { id: 11, nama: "Dokumen Tender 2024",            rak: "RAK-D2", nfcKey: "04:55:9F:2C", status: "ada" },
  { id: 12, nama: "Rekod Mesyuarat Jawatankuasa",   rak: "RAK-D3", nfcKey: "04:66:4A:7D", status: "ada" },
  { id: 13, nama: "Pelan Strategik 2025-2030",      rak: "RAK-E1", nfcKey: "04:77:8B:1E", status: "ada" },
  { id: 14, nama: "Laporan Audit Dalaman",          rak: "RAK-E2", nfcKey: "04:88:2C:5F", status: "diambil", pengambil: "Hafizuddin Ismail",       tarikhAmbil: "2024-07-01 11:20" },
  { id: 15, nama: "Fail Kakitangan Tetap",          rak: "RAK-E3", nfcKey: "04:99:6D:3A", status: "ada" },
];

// ─── Logo ─────────────────────────────────────────────────────────────────────

function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims      = size === "lg" ? 56 : size === "md" ? 40 : 32;
  const titleSize = size === "lg" ? "text-2xl" : size === "md" ? "text-xl" : "text-base";
  const subSize   = size === "lg" ? "text-[11px]" : "text-[9px]";

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className="relative flex-shrink-0 rounded-lg flex items-center justify-center"
        style={{
          width: dims, height: dims,
          background: "linear-gradient(135deg, #c9a84c 0%, #f0d080 50%, #c9a84c 100%)",
          boxShadow: "0 0 20px rgba(201,168,76,0.3)",
        }}
      >
        <Archive size={dims * 0.5} className="text-[#070d1a]" strokeWidth={2} />
      </div>
      <div>
        <div
          className={`font-extrabold tracking-tight ${titleSize} leading-none`}
          style={{ fontFamily: FONT_SANS, color: "#e4ecf7", letterSpacing: "-0.02em" }}
        >
          ARKIB<span style={{ color: "#c9a84c" }}>SYS</span>
        </div>
        {size !== "sm" && (
          <div
            className={`${subSize} mt-0.5 tracking-[0.18em] uppercase`}
            style={{ fontFamily: FONT_MONO, color: "#6b82a8" }}
          >
            Sistem Rak Simpanan
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Pengambil Modal ──────────────────────────────────────────────────────────

function PengambilModal({ book, onClose }: { book: BookEntry; onClose: () => void }) {
  const t = useTheme();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-sm rounded-2xl overflow-hidden"
        style={{ background: t.cardBg, border: `1px solid ${t.accentBorder}`, boxShadow: "0 0 60px rgba(201,168,76,0.1), 0 25px 50px rgba(0,0,0,0.6)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${t.accent}, transparent)` }} />
        <div className="p-6">
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: t.accentBg, border: `1px solid ${t.accentBorder}` }}>
                <UserCheck size={16} style={{ color: t.accent }} />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: t.accent, fontFamily: FONT_MONO }}>Maklumat Pengambilan</div>
                <div className="text-[10px] mt-0.5" style={{ color: t.muted, fontFamily: FONT_MONO }}>Rekod semasa peminjaman</div>
              </div>
            </div>
            <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center transition-all" style={{ color: t.muted }}>
              <X size={14} />
            </button>
          </div>
          <div className="rounded-xl px-4 py-3 mb-5" style={{ background: t.inputBg, border: `1px solid ${t.innerBorder}` }}>
            <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: t.muted, fontFamily: FONT_MONO }}>Nama</div>
            <div className="text-sm font-semibold" style={{ color: t.text, fontFamily: FONT_SANS }}>{book.nama}</div>
            <div className="text-xs mt-0.5" style={{ color: t.muted, fontFamily: FONT_MONO }}>{book.rak}</div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: t.accentBg }}>
                <User size={13} style={{ color: t.accent }} />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest" style={{ color: t.muted, fontFamily: FONT_MONO }}>Nama Pengambil</div>
                <div className="text-sm font-semibold" style={{ color: t.text, fontFamily: FONT_SANS }}>{book.pengambil ?? "—"}</div>
              </div>
            </div>
            {book.tarikhAmbil && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: t.accentBg }}>
                  <Clock size={13} style={{ color: t.accent }} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest" style={{ color: t.muted, fontFamily: FONT_MONO }}>Tarikh &amp; Masa</div>
                  <div className="text-sm font-medium" style={{ color: t.text, fontFamily: FONT_MONO }}>{book.tarikhAmbil}</div>
                </div>
              </div>
            )}
          </div>
          <button onClick={onClose} className="w-full mt-6 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{ background: `linear-gradient(135deg,${t.accent},#f0d080)`, color: t.accentFg, fontFamily: FONT_SANS }}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Status Cell ──────────────────────────────────────────────────────────────

function StatusCell({ book, onClick }: { book: BookEntry; onClick: () => void }) {
  const t = useTheme();
  if (book.status === "ada") {
    return (
      <div className="flex items-center gap-2">
        <div className="relative w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: t.green }}>
          <div className="absolute inset-0 rounded-full animate-ping opacity-40" style={{ background: t.green, animationDuration: "2.5s" }} />
        </div>
        <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: t.green, fontFamily: FONT_MONO }}>ADA</span>
      </div>
    );
  }
  return (
    <button onClick={onClick} className="flex items-center gap-2 group" title="Klik untuk lihat pengambil">
      <div className="relative w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: t.red }}>
        <div className="absolute inset-0 rounded-full animate-ping opacity-40" style={{ background: t.red, animationDuration: "1.5s" }} />
      </div>
      <span className="text-xs font-semibold tracking-widest uppercase group-hover:underline underline-offset-2" style={{ color: t.red, fontFamily: FONT_MONO }}>DIAMBIL</span>
      <UserCheck size={10} style={{ color: t.red }} className="opacity-60 group-hover:opacity-100 transition-opacity" />
    </button>
  );
}

// ─── Login Page ───────────────────────────────────────────────────────────────

function LoginPage({ onLogin }: { onLogin: (username: string, password: string) => boolean }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) { setError("Sila masukkan nama pengguna dan kata laluan."); return; }
    setLoading(true); setError("");
    setTimeout(() => {
      const ok = onLogin(username.trim(), password.trim());
      if (!ok) setError("Nama pengguna atau kata laluan tidak sah.");
      setLoading(false);
    }, 700);
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#070d1a", fontFamily: FONT_SANS }}>
      {/* Left decorative panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-[45%] p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0e1628 0%, #07101f 100%)", borderRight: "1px solid rgba(201,168,76,0.1)" }}
      >
        {/* Geometric accents */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)", transform: "translate(-30%, 30%)" }} />
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#c9a84c" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <Logo size="md" />

        <div>
          <div className="text-5xl font-extrabold leading-tight mb-6" style={{ color: "#e4ecf7", letterSpacing: "-0.03em" }}>
            Pengurusan<br />
            <span style={{ color: "#c9a84c" }}>Rak Simpanan</span><br />
            Digital
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#6b82a8" }}>
            Sistem pengurusan arkib bersepadu dengan pemantauan status masa nyata dan rekod pengambilan automatik.
          </p>
        </div>

        <div className="flex items-center gap-6">
          {[
            { value: "15+", label: "Rekod Aktif" },
            { value: "100%", label: "Ketepatan" },
            { value: "24/7", label: "Pemantauan" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-xl font-extrabold" style={{ color: "#c9a84c" }}>{s.value}</div>
              <div className="text-xs" style={{ color: "#6b82a8", fontFamily: FONT_MONO }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex justify-center mb-10 lg:hidden"><Logo size="md" /></div>

          <div className="mb-8">
            <h2 className="text-2xl font-extrabold mb-2" style={{ color: "#e4ecf7", letterSpacing: "-0.02em" }}>Log Masuk</h2>
            <p className="text-sm" style={{ color: "#6b82a8" }}>Masukkan kelayakan anda untuk meneruskan</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#6b82a8", fontFamily: FONT_MONO }}>
                Nama Pengguna
              </label>
              <div className="relative">
                <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#6b82a8" }} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Nama pengguna"
                  className="w-full pl-11 pr-4 py-3.5 text-sm rounded-xl outline-none transition-all"
                  style={{
                    background: "#141f35",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#e4ecf7",
                    fontFamily: FONT_SANS,
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)"}
                  onBlur={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#6b82a8", fontFamily: FONT_MONO }}>
                Kata Laluan
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#6b82a8" }} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Kata laluan"
                  className="w-full pl-11 pr-4 py-3.5 text-sm rounded-xl outline-none transition-all"
                  style={{
                    background: "#141f35",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#e4ecf7",
                    fontFamily: FONT_SANS,
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)"}
                  onBlur={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2.5 text-xs px-4 py-3 rounded-xl" style={{ background: "rgba(224,82,82,0.1)", border: "1px solid rgba(224,82,82,0.2)", color: "#e05252" }}>
                <AlertCircle size={13} />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 mt-2"
              style={{
                background: loading ? "rgba(201,168,76,0.4)" : "linear-gradient(135deg, #c9a84c 0%, #f0d080 100%)",
                color: "#070d1a",
                fontFamily: FONT_SANS,
                boxShadow: loading ? "none" : "0 0 30px rgba(201,168,76,0.25)",
              }}
            >
              {loading
                ? <div className="w-4 h-4 border-2 border-[#070d1a]/30 border-t-[#070d1a] rounded-full animate-spin" />
                : <> Log Masuk <ChevronRight size={16} /> </>}
            </button>
          </form>

          <p className="text-center text-xs mt-8" style={{ color: "#6b82a8", fontFamily: FONT_MONO }}>
            Akses terhad kepada kakitangan yang diberi kuasa sahaja
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Content ────────────────────────────────────────────────────────

function DashboardContent({ books, isAdmin, onToggleStatus }: {
  books: BookEntry[];
  isAdmin: boolean;
  onToggleStatus: (id: number) => void;
}) {
  const t = useTheme();
  const [search, setSearch]       = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [modalBook, setModalBook] = useState<BookEntry | null>(null);

  const filtered = useMemo(
    () => books.filter((b) =>
      b.nama.toLowerCase().includes(search.toLowerCase()) ||
      b.rak.toLowerCase().includes(search.toLowerCase())
    ),
    [books, search]
  );

  const adaCount     = books.filter((b) => b.status === "ada").length;
  const diambilCount = books.filter((b) => b.status === "diambil").length;
  const pctAda       = Math.round((adaCount / books.length) * 100);
  const cols = isAdmin ? "3rem 1fr 100px 150px 64px" : "3rem 1fr 100px 150px";

  return (
    <div className="p-6 lg:p-8" style={{ fontFamily: FONT_SANS }}>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { icon: <BookOpen size={18} />,    label: "Jumlah Rekod", value: books.length,  sub: "buku & fail",               color: t.text,  accent: t.border,                        border: t.border },
          { icon: <TrendingUp size={18} />,  label: "Tersedia",     value: adaCount,      sub: `${pctAda}% daripada jumlah`, color: t.green, accent: `${t.green}1a`,                  border: `${t.green}33` },
          { icon: <AlertCircle size={18} />, label: "Diambil",      value: diambilCount,  sub: "sedang dipinjam",            color: t.red,   accent: `${t.red}1a`,                    border: `${t.red}33` },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl p-5 relative overflow-hidden"
            style={{ background: t.cardBg, border: `1px solid ${s.border}` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: s.accent, color: s.color }}>
                {s.icon}
              </div>
            </div>
            <div className="text-3xl font-extrabold mb-0.5" style={{ color: s.color, letterSpacing: "-0.02em" }}>{s.value}</div>
            <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: t.muted }}>{s.label}</div>
            <div className="text-[11px]" style={{ color: t.muted, fontFamily: FONT_MONO }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* ESP32 banner — ADMIN only */}
      {isAdmin && (
        <div className="flex items-center gap-3 rounded-xl px-5 py-3 mb-6"
          style={{ background: t.cardBg, border: `1px solid ${t.accentBorder}` }}>
          <Cpu size={15} style={{ color: t.accent }} />
          <span className="text-xs flex-1" style={{ color: t.muted, fontFamily: FONT_MONO }}>ESP32 NFC Gateway</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: t.green }} />
            <span className="text-xs font-semibold" style={{ color: t.green, fontFamily: FONT_MONO }}>ONLINE</span>
          </div>
          <span className="text-[10px] ml-4 hidden sm:block" style={{ color: t.muted, fontFamily: FONT_MONO }}>
            NFC tap kemas kini status + nama pengambil secara automatik
          </span>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-5">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Carian..."
          className="w-full pl-11 pr-4 py-3.5 text-sm rounded-xl outline-none transition-all"
          style={{ background: t.cardBg, border: `1px solid ${t.border}`, color: t.text, fontFamily: FONT_SANS }}
          onFocus={(e) => e.currentTarget.style.borderColor = t.accentBorder}
          onBlur={(e) => e.currentTarget.style.borderColor = t.border}
        />
        {search && (
          <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2" style={{ color: t.muted }}>
            <X size={14} />
          </button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: t.cardBg, border: `1px solid ${t.border}` }}>
        <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${t.border}`, background: t.accentBg + "30" }}>
          <div>
            <h2 className="font-extrabold tracking-tight text-base" style={{ color: t.text, letterSpacing: "-0.01em" }}>RAK SIMPANAN</h2>
            <p className="text-xs mt-0.5" style={{ color: t.muted, fontFamily: FONT_MONO }}>
              {filtered.length} rekod{search && ` · "${search}"`}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs" style={{ color: t.muted }}>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full inline-block" style={{ background: t.green }} />Ada</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full inline-block" style={{ background: t.red }} />Diambil</span>
            {isAdmin && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase"
                style={{ background: t.accentBg, color: t.accent, border: `1px solid ${t.accentBorder}`, fontFamily: FONT_MONO }}>
                ADMIN
              </span>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
        <div className="grid px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] min-w-[480px]"
          style={{ gridTemplateColumns: cols, color: t.muted, borderBottom: `1px solid ${t.innerBorder}`, background: t.rowHover, fontFamily: FONT_MONO }}>
          <span>#</span><span>Nama</span><span>Rak</span><span>Status</span>
          {isAdmin && <span className="text-right">Edit</span>}
        </div>

        <div>
          {filtered.length === 0 ? (
            <div className="py-20 text-center" style={{ color: t.muted }}>
              <BookOpen size={32} className="mx-auto mb-3 opacity-20" />
              <p className="text-sm">Tiada rekod dijumpai.</p>
            </div>
          ) : (
            filtered.map((book, idx) => (
              <div
                key={book.id}
                className="grid px-6 items-center transition-colors min-w-[480px]"
                style={{
                  gridTemplateColumns: cols,
                  borderBottom: `1px solid ${t.innerBorder}`,
                  paddingTop: "14px",
                  paddingBottom: "14px",
                  background: editingId === book.id ? t.accentBg : undefined,
                }}
                onMouseEnter={(e) => { if (editingId !== book.id) e.currentTarget.style.background = t.rowHover; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = editingId === book.id ? t.accentBg : ""; }}
              >
                <span className="text-[11px]" style={{ color: t.muted, fontFamily: FONT_MONO }}>{String(idx + 1).padStart(2, "0")}</span>
                <span className="text-sm font-medium pr-4 truncate" style={{ color: t.text }}>{book.nama}</span>
                <span className="text-[11px] font-semibold" style={{ color: t.muted, fontFamily: FONT_MONO }}>{book.rak}</span>
                <StatusCell book={book} onClick={() => setModalBook(book)} />
                {isAdmin && (
                  <div className="flex justify-end">
                    {editingId === book.id ? (
                      <div className="flex gap-1.5">
                        <button onClick={() => { onToggleStatus(book.id); setEditingId(null); }}
                          className="p-1.5 rounded-lg transition-colors"
                          style={{ background: `${t.green}20`, color: t.green }}>
                          <Check size={12} />
                        </button>
                        <button onClick={() => setEditingId(null)}
                          className="p-1.5 rounded-lg transition-colors"
                          style={{ background: t.rowHover, color: t.muted }}>
                          <X size={12} />
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => setEditingId(book.id)}
                        className="p-1.5 rounded-lg transition-all"
                        style={{ color: t.accent }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = t.accentBg; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = ""; }}>
                        <Edit3 size={12} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        </div>{/* end overflow-x-auto */}
      </div>

      {!isAdmin && (
        <p className="text-[11px] mt-3 flex items-center gap-1.5" style={{ color: t.muted, fontFamily: FONT_MONO }}>
          <UserCheck size={11} />
          Klik pada status DIAMBIL untuk mengetahui nama pengambil.
        </p>
      )}

      {modalBook && <PengambilModal book={modalBook} onClose={() => setModalBook(null)} />}
    </div>
  );
}

// ─── About Content ────────────────────────────────────────────────────────────

function AboutContent({ isAdmin }: { isAdmin: boolean }) {
  const t = useTheme();
  return (
    <div className="p-6 lg:p-8 max-w-2xl" style={{ fontFamily: FONT_SANS }}>
      <h1 className="text-2xl font-extrabold mb-6" style={{ color: t.text, letterSpacing: "-0.02em" }}>Tentang Sistem</h1>
      <div className="rounded-2xl overflow-hidden" style={{ background: t.cardBg, border: `1px solid ${t.border}` }}>
        <div style={{ height: 2, background: `linear-gradient(90deg, ${t.accent}, transparent)` }} />
        <div className="p-7 space-y-6">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: t.accent, fontFamily: FONT_MONO }}>Keterangan</h3>
            <p className="text-sm leading-relaxed" style={{ color: t.muted }}>
              ARKIBSYS adalah sistem pengurusan rak simpanan digital yang membolehkan pemantauan status
              ketersediaan buku dan fail secara masa nyata. Status dikemas kini secara automatik setiap
              kali buku diambil atau dipulangkan.
            </p>
          </div>
          <div style={{ borderTop: `1px solid ${t.innerBorder}`, paddingTop: "1.5rem" }}>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: t.accent, fontFamily: FONT_MONO }}>Ciri-Ciri Utama</h3>
            <ul className="space-y-2.5">
              {[
                "Paparan status ketersediaan buku secara masa nyata",
                "Carian pantas nama buku dan lokasi rak",
                "Maklumat pengambil boleh dilihat dengan klik status",
                "Kemas kini status automatik tanpa campur tangan manual",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm" style={{ color: t.muted }}>
                  <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: t.accent }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {isAdmin && (
            <div style={{ borderTop: `1px solid ${t.innerBorder}`, paddingTop: "1.5rem" }}>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: t.accent, fontFamily: FONT_MONO }}>Aliran Kerja Automatik</h3>
              <div className="space-y-3">
                {[
                  { step: "01", label: "Tap NFC",     desc: "Pengguna mengetuk cip NFC buku pada NFC Reader" },
                  { step: "02", label: "Arduino Uno", desc: "Arduino membaca UID + nama pengguna, hantar ke ESP32" },
                  { step: "03", label: "ESP32",       desc: "ESP32 menghantar nama pengambil + status baharu ke ARKIBSYS" },
                  { step: "04", label: "Kemas Kini",  desc: "Status & nama pengambil dikemas kini secara automatik" },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: t.accentBg, color: t.accent, border: `1px solid ${t.accentBorder}`, fontFamily: FONT_MONO }}>
                      {s.step}
                    </span>
                    <div>
                      <div className="text-xs font-semibold mb-0.5" style={{ color: t.text }}>{s.label}</div>
                      <div className="text-xs" style={{ color: t.muted }}>{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div style={{ borderTop: `1px solid ${t.innerBorder}`, paddingTop: "1.5rem" }}>
            <span className="text-[10px] px-3 py-1 rounded-full" style={{ background: t.rowHover, color: t.muted, fontFamily: FONT_MONO }}>
              v1.0.0 — 2024
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Content ────────────────────────────────────────────────────────────

function AdminContent({ books, onAddBook, onDeleteBook, visitors, onAddVisitor, onDeleteVisitor }: {
  books: BookEntry[];
  onAddBook: (b: Omit<BookEntry, "id" | "status">) => void;
  onDeleteBook: (id: number) => void;
  visitors: VisitorEntry[];
  onAddVisitor: (v: Omit<VisitorEntry, "id" | "tarikhDaftar">) => void;
  onDeleteVisitor: (id: number) => void;
}) {
  const [nama, setNama]     = useState("");
  const [rak, setRak]       = useState("");
  const [nfcKey, setNfcKey] = useState("");
  const [showKeys, setShowKeys] = useState(false);
  const [error, setError]   = useState("");
  const [success, setSuccess] = useState("");

  // visitor form state
  const [vNama, setVNama]         = useState("");
  const [vUsername, setVUsername] = useState("");
  const [vPassword, setVPassword] = useState("");
  const [showVPass, setShowVPass] = useState(false);
  const [vError, setVError]       = useState("");
  const [vSuccess, setVSuccess]   = useState("");

  const handleAddVisitor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vNama.trim() || !vUsername.trim() || !vPassword.trim()) { setVError("Semua medan wajib diisi."); return; }
    if (vUsername.trim().toUpperCase() === "ADMIN") { setVError("Nama pengguna tidak dibenarkan."); return; }
    const dup = visitors.find((v) => v.username.toLowerCase() === vUsername.trim().toLowerCase());
    if (dup) { setVError(`Nama pengguna "${vUsername}" sudah didaftarkan.`); return; }
    onAddVisitor({ nama: vNama.trim(), username: vUsername.trim(), password: vPassword.trim() });
    setVNama(""); setVUsername(""); setVPassword(""); setVError("");
    setVSuccess("Visitor berjaya didaftarkan.");
    setTimeout(() => setVSuccess(""), 3000);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !rak.trim() || !nfcKey.trim()) { setError("Semua medan wajib diisi."); return; }
    const dup = books.find((b) => b.nfcKey?.toLowerCase() === nfcKey.trim().toLowerCase());
    if (dup) { setError(`NFC Key sudah digunakan oleh "${dup.nama}".`); return; }
    onAddBook({ nama: nama.trim(), rak: rak.trim(), nfcKey: nfcKey.trim() });
    setNama(""); setRak(""); setNfcKey(""); setError("");
    setSuccess("Rekod berjaya ditambah.");
    setTimeout(() => setSuccess(""), 3000);
  };

  const t = useTheme();
  const IS = { background: t.inputBg, border: `1px solid ${t.border}`, color: t.text, fontFamily: FONT_SANS };

  return (
    <div className="p-6 lg:p-8 max-w-4xl space-y-6" style={{ fontFamily: FONT_SANS }}>
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-extrabold" style={{ color: t.text, letterSpacing: "-0.02em" }}>Panel Admin</h1>
        <span className="text-[10px] px-3 py-1 rounded-full font-bold tracking-widest uppercase"
          style={{ background: t.accentBg, color: t.accent, border: `1px solid ${t.accentBorder}`, fontFamily: FONT_MONO }}>
          AKSES PENUH
        </span>
      </div>

      {/* ESP32 info */}
      <div className="rounded-2xl overflow-hidden" style={{ background: t.cardBg, border: `1px solid ${t.accentBorder}` }}>
        <div style={{ height: 2, background: `linear-gradient(90deg, ${t.accent}, transparent)` }} />
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <Cpu size={14} style={{ color: t.accent }} />
            <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: t.accent, fontFamily: FONT_MONO }}>Integrasi ESP32 + NFC</h2>
            <div className="ml-auto flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: t.green }} />
              <span className="text-[10px] font-bold" style={{ color: t.green, fontFamily: FONT_MONO }}>ONLINE</span>
            </div>
          </div>
          <p className="text-xs leading-relaxed mb-4" style={{ color: t.muted }}>
            Setiap buku/fail mesti ada cip NFC unik. Apabila diketuk, Arduino Uno membaca UID dan nama pengguna,
            lalu ESP32 menghantar data ke sistem — status dan nama pengambil dikemas kini automatik.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Endpoint ESP32", value: "POST /api/nfc/tap", icon: <Cpu size={11} /> },
              { label: "Format UID",     value: "XX:XX:XX:XX",       icon: <Key size={11} /> },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2.5 px-4 py-3 rounded-xl"
                style={{ background: t.inputBg, border: `1px solid ${t.innerBorder}` }}>
                <span style={{ color: t.accent }}>{item.icon}</span>
                <div>
                  <div className="text-[9px] uppercase tracking-widest" style={{ color: t.muted, fontFamily: FONT_MONO }}>{item.label}</div>
                  <div className="text-xs font-semibold" style={{ color: t.text, fontFamily: FONT_MONO }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add form */}
      <div className="rounded-2xl p-6" style={{ background: t.cardBg, border: `1px solid ${t.border}` }}>
        <div className="flex items-center gap-2 mb-5">
          <Plus size={14} style={{ color: t.accent }} />
          <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: t.accent, fontFamily: FONT_MONO }}>Tambah Rekod Baru</h2>
        </div>
        <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Nama",          val: nama,   set: setNama,   icon: <BookOpen size={12} />, placeholder: "cth. Fail Projek 2024", mono: false },
            { label: "Tempat Rak",    val: rak,    set: setRak,    icon: <MapPin size={12} />,   placeholder: "cth. RAK-F1",           mono: true },
            { label: "NFC Key (UID)", val: nfcKey, set: setNfcKey, icon: <Key size={12} />,      placeholder: "cth. 04:AB:CD:EF",      mono: true },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: t.muted, fontFamily: FONT_MONO }}>{f.label}</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }}>{f.icon}</span>
                <input type="text" value={f.val} onChange={(e) => f.set(e.target.value)} placeholder={f.placeholder}
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl outline-none transition-all"
                  style={{ ...IS, fontFamily: f.mono ? FONT_MONO : FONT_SANS }}
                  onFocus={(e) => e.currentTarget.style.borderColor = t.accentBorder}
                  onBlur={(e) => e.currentTarget.style.borderColor = t.border} />
              </div>
            </div>
          ))}
          {(error || success) && (
            <div className="sm:col-span-3 text-xs px-4 py-2.5 rounded-xl"
              style={{ background: error ? `${t.red}15` : `${t.green}15`, border: `1px solid ${error ? t.red : t.green}33`, color: error ? t.red : t.green }}>
              {error || success}
            </div>
          )}
          <div className="sm:col-span-3 flex justify-end">
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
              style={{ background: `linear-gradient(135deg,${t.accent},#f0d080)`, color: t.accentFg, fontFamily: FONT_SANS }}>
              <Plus size={14} /> Tambah Rekod
            </button>
          </div>
        </form>
      </div>

      {/* Visitor Registration */}
      <div className="rounded-2xl overflow-hidden" style={{ background: t.cardBg, border: `1px solid ${t.border}` }}>
        <div style={{ height: 2, background: `linear-gradient(90deg, ${t.muted}, transparent)` }} />
        <div className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <UserPlus size={14} style={{ color: t.accent }} />
            <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: t.accent, fontFamily: FONT_MONO }}>Daftar Visitor Baharu</h2>
            <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full" style={{ background: t.rowHover, color: t.muted, fontFamily: FONT_MONO }}>
              {visitors.length} visitor berdaftar
            </span>
          </div>
          <form onSubmit={handleAddVisitor} className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
            {[
              { label: "Nama Penuh",    val: vNama,     set: setVNama,     icon: <User size={12} />,  placeholder: "cth. Ahmad bin Ali", mono: false },
              { label: "Nama Pengguna", val: vUsername, set: setVUsername, icon: <Users size={12} />, placeholder: "cth. ahmad123",     mono: true  },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: t.muted, fontFamily: FONT_MONO }}>{f.label}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }}>{f.icon}</span>
                  <input type="text" value={f.val} onChange={(e) => f.set(e.target.value)} placeholder={f.placeholder}
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl outline-none transition-all"
                    style={{ ...IS, fontFamily: f.mono ? FONT_MONO : FONT_SANS }}
                    onFocus={(e) => e.currentTarget.style.borderColor = t.accentBorder}
                    onBlur={(e) => e.currentTarget.style.borderColor = t.border} />
                </div>
              </div>
            ))}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: t.muted, fontFamily: FONT_MONO }}>Kata Laluan</label>
              <div className="relative">
                <Lock size={12} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
                <input type={showVPass ? "text" : "password"} value={vPassword} onChange={(e) => setVPassword(e.target.value)}
                  placeholder="Kata laluan visitor"
                  className="w-full pl-9 pr-9 py-2.5 text-sm rounded-xl outline-none transition-all"
                  style={IS}
                  onFocus={(e) => e.currentTarget.style.borderColor = t.accentBorder}
                  onBlur={(e) => e.currentTarget.style.borderColor = t.border} />
                <button type="button" onClick={() => setShowVPass((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: t.muted }}>
                  {showVPass ? <EyeOff size={12} /> : <Eye size={12} />}
                </button>
              </div>
            </div>
            {(vError || vSuccess) && (
              <div className="sm:col-span-3 text-xs px-4 py-2.5 rounded-xl"
                style={{ background: vError ? `${t.red}15` : `${t.green}15`, border: `1px solid ${vError ? t.red : t.green}33`, color: vError ? t.red : t.green }}>
                {vError || vSuccess}
              </div>
            )}
            <div className="sm:col-span-3 flex justify-end">
              <button type="submit" className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
                style={{ background: `linear-gradient(135deg,${t.accent},#f0d080)`, color: t.accentFg, fontFamily: FONT_SANS }}>
                <UserPlus size={14} /> Daftar Visitor
              </button>
            </div>
          </form>
          {visitors.length > 0 && (
            <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${t.innerBorder}` }}>
              <div className="grid px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest"
                style={{ gridTemplateColumns: "3rem 1fr 130px 130px 140px 40px", color: t.muted, background: t.rowHover, borderBottom: `1px solid ${t.innerBorder}`, fontFamily: FONT_MONO }}>
                <span>#</span><span>Nama Penuh</span><span>Username</span><span>Kata Laluan</span><span>Tarikh Daftar</span><span />
              </div>
              {visitors.map((v, idx) => (
                <div key={v.id} className="grid px-5 items-center transition-colors"
                  style={{ gridTemplateColumns: "3rem 1fr 130px 130px 140px 40px", paddingTop: 12, paddingBottom: 12, borderBottom: `1px solid ${t.innerBorder}` }}
                  onMouseEnter={(e) => e.currentTarget.style.background = t.rowHover}
                  onMouseLeave={(e) => e.currentTarget.style.background = ""}>
                  <span className="text-[11px]" style={{ color: t.muted, fontFamily: FONT_MONO }}>{String(idx + 1).padStart(2, "0")}</span>
                  <span className="text-sm font-medium truncate pr-3" style={{ color: t.text }}>{v.nama}</span>
                  <span className="text-[11px]" style={{ color: t.accent, fontFamily: FONT_MONO }}>{v.username}</span>
                  <span className="text-[11px] tracking-widest" style={{ color: t.muted, fontFamily: FONT_MONO }}>••••••••</span>
                  <span className="text-[11px]" style={{ color: t.muted, fontFamily: FONT_MONO }}>{v.tarikhDaftar}</span>
                  <div className="flex justify-end">
                    <button onClick={() => onDeleteVisitor(v.id)} className="p-1.5 rounded-lg transition-all" style={{ color: t.muted }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${t.red}15`; (e.currentTarget as HTMLButtonElement).style.color = t.red; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = ""; (e.currentTarget as HTMLButtonElement).style.color = t.muted; }}>
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Book table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: t.cardBg, border: `1px solid ${t.border}` }}>
        <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${t.innerBorder}` }}>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: t.accent, fontFamily: FONT_MONO }}>Senarai Rekod &amp; NFC Key</h2>
            <p className="text-[11px] mt-0.5" style={{ color: t.muted, fontFamily: FONT_MONO }}>{books.length} rekod berdaftar</p>
          </div>
          <button onClick={() => setShowKeys((v) => !v)} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all"
            style={{ color: t.muted, border: `1px solid ${t.border}` }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = t.accentBorder; (e.currentTarget as HTMLButtonElement).style.color = t.accent; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = t.border; (e.currentTarget as HTMLButtonElement).style.color = t.muted; }}>
            {showKeys ? <EyeOff size={12} /> : <Eye size={12} />}
            {showKeys ? "Sembunyikan" : "Tunjukkan"} Key
          </button>
        </div>
        <div className="grid px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest"
          style={{ gridTemplateColumns: "3rem 1fr 90px 150px 110px 150px 40px", color: t.muted, borderBottom: `1px solid ${t.innerBorder}`, fontFamily: FONT_MONO }}>
          <span>#</span><span>Nama</span><span>Rak</span><span>NFC Key</span><span>Status</span><span>Pengambil</span><span />
        </div>
        <div>
          {books.map((book, idx) => (
            <div key={book.id} className="grid px-6 items-center transition-colors"
              style={{ gridTemplateColumns: "3rem 1fr 90px 150px 110px 150px 40px", paddingTop: 13, paddingBottom: 13, borderBottom: `1px solid ${t.innerBorder}` }}
              onMouseEnter={(e) => e.currentTarget.style.background = t.rowHover}
              onMouseLeave={(e) => e.currentTarget.style.background = ""}>
              <span className="text-[11px]" style={{ color: t.muted, fontFamily: FONT_MONO }}>{String(idx + 1).padStart(2, "0")}</span>
              <span className="text-sm font-medium truncate pr-3" style={{ color: t.text }}>{book.nama}</span>
              <span className="text-[11px]" style={{ color: t.muted, fontFamily: FONT_MONO }}>{book.rak}</span>
              <span style={{ fontFamily: FONT_MONO }}>
                {showKeys
                  ? <span className="text-[11px] px-2 py-0.5 rounded" style={{ background: t.accentBg, color: t.accent }}>{book.nfcKey}</span>
                  : <span className="text-[11px] tracking-widest" style={{ color: t.muted }}>••••••••••••</span>}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: book.status === "ada" ? t.green : t.red }} />
                <span className="text-[11px] font-semibold uppercase" style={{ color: book.status === "ada" ? t.green : t.red, fontFamily: FONT_MONO }}>
                  {book.status === "ada" ? "ADA" : "DIAMBIL"}
                </span>
              </div>
              <span className="text-[11px] truncate pr-2" style={{ color: book.pengambil ? t.text : t.muted, fontFamily: FONT_SANS }}>
                {book.pengambil ?? "—"}
              </span>
              <div className="flex justify-end">
                <button onClick={() => onDeleteBook(book.id)} className="p-1.5 rounded-lg transition-all" style={{ color: t.muted }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${t.red}15`; (e.currentTarget as HTMLButtonElement).style.color = t.red; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = ""; (e.currentTarget as HTMLButtonElement).style.color = t.muted; }}>
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Help Content ─────────────────────────────────────────────────────────────

function HelpContent({ isAdmin }: { isAdmin: boolean }) {
  const visitorFaqs = [
    { q: "Bagaimana cara mencari buku?",      a: "Gunakan bar carian di papan pemuka. Taip nama buku, fail, atau kod rak — senarai ditapis secara automatik." },
    { q: "Apa maksud lampu hijau dan merah?", a: "Hijau = buku/fail masih ada di rak. Merah = buku/fail telah diambil." },
    { q: "Siapa yang mengambil buku ini?",    a: "Klik pada status DIAMBIL (merah) dalam papan pemuka untuk melihat nama pengambil dan tarikh ia diambil." },
  ];
  const adminFaqs = [
    { q: "Bagaimana sistem kemas kini status secara automatik?", a: "Setiap buku dilengkapi cip pengecam unik. Apabila dikesan oleh pembaca, nama pengambil dan status dikemas kini secara automatik." },
    { q: "Bagaimana log masuk sebagai admin?", a: "Nama pengguna: ADMIN, kata laluan: ADMIN. Admin boleh ubah status, lihat maklumat teknikal, tambah dan padam rekod." },
  ];
  const faqs = isAdmin ? [...visitorFaqs, ...adminFaqs] : visitorFaqs;

  const t = useTheme();
  return (
    <div className="p-6 lg:p-8 max-w-2xl" style={{ fontFamily: FONT_SANS }}>
      <h1 className="text-2xl font-extrabold mb-6" style={{ color: t.text, letterSpacing: "-0.02em" }}>Pusat Bantuan</h1>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="rounded-xl p-5" style={{ background: t.cardBg, border: `1px solid ${t.border}` }}>
            <h3 className="text-sm font-semibold mb-2 flex items-start gap-2.5" style={{ color: t.text }}>
              <span className="w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: t.accentBg, color: t.accent, border: `1px solid ${t.accentBorder}`, fontFamily: FONT_MONO }}>
                ?
              </span>
              {faq.q}
            </h3>
            <p className="text-sm leading-relaxed pl-7" style={{ color: t.muted }}>{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Dashboard Shell ──────────────────────────────────────────────────────────

function Dashboard({ username, onLogout, visitors, onAddVisitor, onDeleteVisitor }: {
  username: string;
  onLogout: () => void;
  visitors: VisitorEntry[];
  onAddVisitor: (v: Omit<VisitorEntry, "id" | "tarikhDaftar">) => void;
  onDeleteVisitor: (id: number) => void;
}) {
  const [activePage, setActivePage]   = useState<NavPage>("dashboard");
  const [books, setBooks]             = useState<BookEntry[]>(initialBooks);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDark, setIsDark]           = useState(true);
  const t = isDark ? darkTheme : lightTheme;
  const isAdmin = username === "ADMIN";

  const handleToggleStatus = (id: number) =>
    setBooks((p) => p.map((b) => b.id === id ? { ...b, status: b.status === "ada" ? "diambil" : "ada" } : b));
  const handleAddBook = (data: Omit<BookEntry, "id" | "status">) => {
    const newId = Math.max(0, ...books.map((b) => b.id)) + 1;
    setBooks((p) => [...p, { id: newId, status: "ada", ...data }]);
  };
  const handleDeleteBook = (id: number) => setBooks((p) => p.filter((b) => b.id !== id));

  const navItems: { id: NavPage; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={17} /> },
    { id: "about",     label: "About",     icon: <Info size={17} /> },
    ...(isAdmin ? [{ id: "admin" as NavPage, label: "Admin", icon: <ShieldCheck size={17} /> }] : []),
    { id: "help",      label: "Help",      icon: <HelpCircle size={17} /> },
  ];

  const closeSidebar = () => setSidebarOpen(false);

  const SidebarInner = () => (
    <div className="w-72 md:w-60 flex flex-col h-full" style={{ background: t.sidebarBg }}>
      {/* Mobile close button */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3 md:hidden">
        <span className="text-[9px] font-bold tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.3)", fontFamily: FONT_MONO }}>Menu</span>
        <button onClick={closeSidebar} className="w-7 h-7 flex items-center justify-center rounded-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
          <X size={16} />
        </button>
      </div>
      <div className="hidden md:block px-5 pt-6 pb-3">
        <span className="text-[9px] font-bold tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.3)", fontFamily: FONT_MONO }}>Menu Utama</span>
      </div>

      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map((item) => {
          const active = activePage === item.id;
          return (
            <button key={item.id} onClick={() => { setActivePage(item.id); closeSidebar(); }}
              className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-150"
              style={{
                background: active ? "linear-gradient(135deg, rgba(201,168,76,0.18), rgba(201,168,76,0.08))" : "transparent",
                color: active ? "#c9a84c" : "rgba(255,255,255,0.5)",
                border: active ? "1px solid rgba(201,168,76,0.25)" : "1px solid transparent",
              }}>
              {item.icon}
              <span className="whitespace-nowrap">{item.label}</span>
              {active && <ChevronRight size={12} className="ml-auto opacity-50" />}
            </button>
          );
        })}
      </nav>

      <div className="mx-4 my-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} />

      <div className="px-3 pb-6 space-y-1">
        <div className="flex items-center gap-3 px-3.5 py-3 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: isAdmin ? "rgba(201,168,76,0.15)" : "rgba(255,255,255,0.07)", border: `1px solid ${isAdmin ? "rgba(201,168,76,0.25)" : "rgba(255,255,255,0.1)"}` }}>
            {isAdmin ? <ShieldCheck size={14} style={{ color: "#c9a84c" }} /> : <User size={14} style={{ color: "rgba(255,255,255,0.5)" }} />}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold truncate" style={{ color: "#fff" }}>{username}</div>
            <div className="text-[9px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.35)", fontFamily: FONT_MONO }}>
              {isAdmin ? "Pentadbir" : "Pengguna"}
            </div>
          </div>
        </div>
        <button onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all"
          style={{ color: "rgba(255,255,255,0.35)" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(224,82,82,0.12)"; (e.currentTarget as HTMLButtonElement).style.color = "#f87171"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = ""; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.35)"; }}>
          <LogOut size={15} />
          <span className="whitespace-nowrap">Log Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <ThemeCtx.Provider value={t}>
    <div className="min-h-screen flex flex-col" style={{ background: t.pageBg, fontFamily: FONT_SANS }}>

      {/* Top bar */}
      <header className="h-14 flex items-center px-4 flex-shrink-0 z-30"
        style={{ background: t.headerBg, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <button onClick={() => setSidebarOpen((v) => !v)}
          className="w-9 h-9 flex items-center justify-center rounded-lg mr-3 transition-all flex-shrink-0"
          style={{ color: "rgba(255,255,255,0.5)" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = ""; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)"; }}>
          {sidebarOpen ? <PanelLeftClose size={18} /> : <Menu size={18} />}
        </button>

        <div className="flex-1"><Logo size="sm" /></div>

        <div className="flex items-center gap-1.5 mr-3">
          <span className="text-sm hidden sm:inline" style={{ color: "rgba(255,255,255,0.45)" }}>Hi,</span>
          <span className="text-sm font-semibold" style={{ color: "#c9a84c" }}>{username}</span>
        </div>

        <button onClick={() => setIsDark((v) => !v)}
          className="w-9 h-9 flex items-center justify-center rounded-lg transition-all flex-shrink-0"
          title={isDark ? "Mod Terang" : "Mod Malam"}
          style={{ color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.1)" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)"; (e.currentTarget as HTMLButtonElement).style.color = "#c9a84c"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(201,168,76,0.3)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = ""; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)"; }}>
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden relative">

        {/* Mobile overlay backdrop */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-20 md:hidden bg-black/60 backdrop-blur-sm" onClick={closeSidebar} />
        )}

        {/* Sidebar — overlay on mobile, push on desktop */}
        <aside className={`
          fixed md:relative inset-y-0 left-0 z-20
          flex flex-col flex-shrink-0 overflow-hidden
          transition-transform duration-300 ease-in-out
          md:transition-[width] md:duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
        style={{
          width: 280,
          top: 56, // header height
          ...(typeof window !== "undefined" && window.innerWidth >= 768
            ? { width: sidebarOpen ? 240 : 0, position: "relative", top: "auto", transform: "none" }
            : {}),
          background: t.sidebarBg,
          borderRight: `1px solid ${t.sidebarBorder}`,
        }}>
          <SidebarInner />
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto pb-20 md:pb-6" style={{ background: t.pageBg }}>
          {activePage === "dashboard" && <DashboardContent books={books} isAdmin={isAdmin} onToggleStatus={handleToggleStatus} />}
          {activePage === "about"     && <AboutContent isAdmin={isAdmin} />}
          {activePage === "admin"     && <AdminContent books={books} onAddBook={handleAddBook} onDeleteBook={handleDeleteBook} visitors={visitors} onAddVisitor={onAddVisitor} onDeleteVisitor={onDeleteVisitor} />}
          {activePage === "help"      && <HelpContent isAdmin={isAdmin} />}
        </main>
      </div>

      {/* Bottom nav — mobile only */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex md:hidden"
        style={{ background: t.headerBg, borderTop: "1px solid rgba(255,255,255,0.08)", paddingBottom: "env(safe-area-inset-bottom)" }}>
        {navItems.map((item) => {
          const active = activePage === item.id;
          return (
            <button key={item.id} onClick={() => { setActivePage(item.id); setSidebarOpen(false); }}
              className="flex-1 flex flex-col items-center gap-1 py-3 transition-all"
              style={{ color: active ? "#c9a84c" : "rgba(255,255,255,0.35)" }}>
              <span style={{ color: active ? "#c9a84c" : "rgba(255,255,255,0.35)" }}>{item.icon}</span>
              <span className="text-[9px] font-semibold tracking-wide" style={{ fontFamily: FONT_MONO }}>
                {item.label.toUpperCase()}
              </span>
              {active && <span className="absolute bottom-0 w-8 h-0.5 rounded-full" style={{ background: "#c9a84c" }} />}
            </button>
          );
        })}
      </nav>

    </div>
    </ThemeCtx.Provider>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

const STORAGE_KEY = "arkibsys_visitors";

// Module-level cache — survives HMR and React re-renders
let _memCache: VisitorEntry[] = [];

function saveVisitors(list: VisitorEntry[]) {
  _memCache = list;
  const json = JSON.stringify(list);
  try { localStorage.setItem(STORAGE_KEY, json); } catch {}
  try { sessionStorage.setItem(STORAGE_KEY, json); } catch {}
  try {
    document.cookie = `${STORAGE_KEY}=${encodeURIComponent(json)}; path=/; max-age=604800`;
  } catch {}
}

function loadVisitors(): VisitorEntry[] {
  // 1. In-memory cache (fastest)
  if (_memCache.length > 0) return _memCache;
  // 2. localStorage
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) { _memCache = JSON.parse(raw); return _memCache; }
  } catch {}
  // 3. sessionStorage
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) { _memCache = JSON.parse(raw); return _memCache; }
  } catch {}
  // 4. Cookie fallback
  try {
    const c = document.cookie.split(";").find((s) => s.trim().startsWith(STORAGE_KEY + "="));
    if (c) { _memCache = JSON.parse(decodeURIComponent(c.split("=")[1])); return _memCache; }
  } catch {}
  return [];
}

export default function App() {
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const DEFAULT_VISITOR: VisitorEntry = { id: 0, nama: "RAF", username: "RAF", password: "RAF", tarikhDaftar: "2024-01-01 00:00" };

  const [visitors, setVisitors] = useState<VisitorEntry[]>(() => {
    const saved = loadVisitors();
    const hasRaf = saved.some((v) => v.username === "RAF");
    return hasRaf ? saved : [DEFAULT_VISITOR, ...saved];
  });
  // ref so handleLogin always sees latest list even in stale closures
  const visitorsRef = useRef<VisitorEntry[]>(visitors);

  const updateVisitors = (list: VisitorEntry[]) => {
    visitorsRef.current = list;
    saveVisitors(list);
    setVisitors(list);
  };

  const handleLogin = (username: string, password: string): boolean => {
    const u = username.trim();
    const p = password.trim();
    if (u === "ADMIN" && p === "ADMIN") { setLoggedInUser("ADMIN"); return true; }
    // use ref (always fresh) → state → localStorage as fallback chain
    const list = visitorsRef.current.length > 0
      ? visitorsRef.current
      : visitors.length > 0 ? visitors : loadVisitors();
    const match = list.find((v) => v.username.trim() === u && v.password.trim() === p);
    if (match) { setLoggedInUser(match.username); return true; }
    return false;
  };

  const handleAddVisitor = (data: Omit<VisitorEntry, "id" | "tarikhDaftar">) => {
    const cur   = visitorsRef.current;
    const newId = Math.max(0, ...cur.map((v) => v.id)) + 1;
    const now   = new Date().toISOString().slice(0, 16).replace("T", " ");
    updateVisitors([...cur, { id: newId, tarikhDaftar: now, ...data }]);
  };
  const handleDeleteVisitor = (id: number) => updateVisitors(visitorsRef.current.filter((v) => v.id !== id));

  if (!loggedInUser) return <LoginPage onLogin={handleLogin} />;
  return (
    <Dashboard
      username={loggedInUser}
      onLogout={() => setLoggedInUser(null)}
      visitors={visitors}
      onAddVisitor={handleAddVisitor}
      onDeleteVisitor={handleDeleteVisitor}
    />
  );
}
