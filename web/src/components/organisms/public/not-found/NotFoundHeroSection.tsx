import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Home,
  SearchX,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ScribbleCircle,
  ScribbleSparkle,
  ScribbleUnderline,
} from "@/components/atoms/doodles/ScribbleDoodles";

export interface NotFoundHeroSectionProps {
  requestedPath?: string | null;
  onGoBack?: () => void;
}

const AVAILABLE_MODULES = [
  { label: "Materi Belajar TKA Bahasa Indonesia", status: "Siap Diakses" },
  { label: "Latihan Soal & Tryout Adaptif", status: "Siap Diakses" },
  { label: "Dokumentasi & Warta Resmi", status: "Siap Diakses" },
] as const;

export function NotFoundHeroSection({
  requestedPath,
  onGoBack,
}: NotFoundHeroSectionProps) {
  const router = useRouter();
  return (
    <section className="relative overflow-hidden pt-10 pb-12 lg:py-16">
      {/* Background Subtle Gradient Blobs matching LandingHeroSection */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[520px] pointer-events-none -z-10 opacity-70"
        aria-hidden="true"
      >
        <div className="absolute top-10 left-10 w-96 h-96 bg-cyan-100/60 rounded-full blur-3xl" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-amber-100/50 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy, Requested Path Pill & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.18] relative">
                Halaman Ini{" "}
                <span className="relative inline-block text-teal-700 bg-linear-to-r from-teal-700 to-emerald-600 bg-clip-text text-transparent">
                  Belum Ditemukan
                  <ScribbleUnderline
                    variant="wavy"
                    color="#0D9488"
                    delayMs={150}
                  />
                </span>{" "}
                di SIMANTIK
              </h1>

              <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-2xl">
                Sepertinya tautan yang kamu tuju salah ketik, sudah dipindahkan,
                atau telah diarsipkan. Jangan khawatir, kamu bisa langsung
                kembali ke Beranda atau membuka halaman belajar, tryout, dan
                panduan dari tautan di bawah ini.
              </p>
            </div>

            {requestedPath && (
              <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 px-3.5 py-2 text-xs text-slate-600 shadow-2xs">
                <SearchX className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="font-semibold text-slate-500 shrink-0">
                  Alamat diakses:
                </span>
                <code className="font-mono text-slate-800 font-semibold truncate">
                  {requestedPath}
                </code>
              </div>
            )}

            {/* Primary & Secondary Action Pills */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              {onGoBack ? (
                <button
                  type="button"
                  onClick={onGoBack}
                  className="h-12 px-7 rounded-full bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200/90 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-2xs cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-teal-700 stroke-[2.5]" />
                  <span>Halaman Sebelumnya</span>
                </button>
              ) : (
                <div
                  onClick={() => router.push("/help")}
                  className="h-12 px-7 rounded-full bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200/90 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-2xs"
                >
                  <Compass className="w-4 h-4 text-teal-700" />
                  <span>Pusat Bantuan</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-slate-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Platform Belajar TKA Gratis</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Navigasi Cepat ke Materi &amp; Tryout</span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom SIMANTIK Status Preview Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-xl p-5 sm:p-6 space-y-4 relative">
              <ScribbleSparkle
                className="absolute -top-3 -right-2 hidden sm:block"
                color="#F5B731"
                size={26}
              />

              {/* Top Card Header */}
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 text-xs">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/images/logos.png"
                    alt="Logo SIMANTIK"
                    width={36}
                    height={36}
                    className="rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <div className="font-bold text-slate-900 leading-tight">
                      Navigasi SIMANTIK
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Asesmen &amp; Pembelajaran TKA
                    </div>
                  </div>
                </div>
              </div>

              {/* Dark Status Banner mirroring Hero Score Card */}
              <div className="p-5 rounded-2xl bg-linear-to-r from-slate-900 to-[#1E3A44] text-white flex items-center justify-between gap-4 shadow-md">
                <div className="space-y-1 text-left">
                  <span className="text-[11px] font-semibold text-teal-300 block uppercase tracking-wider">
                    Kode Status HTTP
                  </span>
                  <div className="text-lg font-black text-white leading-snug">
                    Halaman Tidak Tersedia
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Periksa kembali URL atau pilih menu aktif di bawah.
                  </p>
                </div>

                <div className="shrink-0">
                  <ScribbleCircle circleColor="#F5B731" strokeWidth={2.8}>
                    <span className="text-3xl sm:text-4xl font-black text-amber-400 tracking-tight px-1">
                      404
                    </span>
                  </ScribbleCircle>
                </div>
              </div>

              {/* Active Platform Modules Status */}
              <div className="space-y-2.5 pt-1">
                {AVAILABLE_MODULES.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-slate-700 truncate">
                      {item.label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-800 bg-cyan-50 border border-cyan-200/80 px-2 py-0.5 rounded-full shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Recommended Action Callout */}
              <div className="p-3 rounded-2xl bg-[#EAF6F8]/80 border border-cyan-200/90 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-teal-700 text-white flex items-center justify-center shrink-0">
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 text-left">
                    <span className="text-[10px] font-bold text-teal-900 block truncate uppercase">
                      Rekomendasi Cepat
                    </span>
                    <span className="text-[11px] font-bold text-slate-800 block truncate">
                      Lanjut Belajar di Portal Siswa
                    </span>
                  </div>
                </div>

                <div
                  onClick={() => router.push("/student/dashboard")}
                  className="px-3 py-1.5 rounded-full bg-[#F5B731] hover:bg-[#E5A721] text-slate-900 font-black text-xs shrink-0 shadow-2xs transition-colors"
                >
                  Buka
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundHeroSection;
