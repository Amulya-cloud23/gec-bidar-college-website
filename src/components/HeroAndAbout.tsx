import { ArrowRight, MapPin, ShieldCheck, GraduationCap } from 'lucide-react';
import { COLLEGE_IMAGES } from '../data/collegeData';

interface HeroAndAboutProps {
  onOpenAdmission: () => void;
}

export default function HeroAndAbout({ onOpenAdmission }: HeroAndAboutProps) {
  return (
    <>
      {/* 2. Hero Banner */}
      <section
        id="home"
        className="relative w-full overflow-hidden bg-[#0A2246] text-white"
      >
        <div className="relative min-h-[540px] lg:min-h-[640px] flex items-center group">
          {/* Background College Building Photo with CSS gradient fallback */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#081C3A] via-[#12376E] to-[#1E3A8A] overflow-hidden">
            <img
              src={COLLEGE_IMAGES.building}
              alt="Government Engineering College Bidar main building with national flag and students"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[center_46%] scale-[1.06] sm:scale-100 transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {/* Measured Scrim for guaranteed >= 4.5:1 text contrast while keeping building photo clear */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#071A36]/90 via-[#0B244B]/65 to-[#0B244B]/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#071A36]/75 via-transparent to-transparent"
            />
          </div>

          {/* Hero Foreground Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
            <div className="max-w-3xl">
              <p className="text-sm sm:text-base font-medium text-orange-300 tracking-wide mb-3">
                Government of Karnataka · Mailoor, Bidar
              </p>

              <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] tracking-tight text-white text-balance">
                Government Engineering College, Bidar
              </h1>

              <p className="mt-5 text-base sm:text-lg text-blue-100/95 font-medium leading-relaxed max-w-2xl">
                Affiliated to VTU Belagavi <span className="text-orange-400 mx-1.5" aria-hidden="true">|</span> Approved by AICTE <span className="text-orange-400 mx-1.5" aria-hidden="true">|</span> KEA Code <span className="font-mono font-semibold text-white">E292</span>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenAdmission}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-display font-bold text-base shadow-lg shadow-orange-950/30 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Admission Open 2026</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#courses"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/25 font-display font-semibold text-base backdrop-blur-sm transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Courses
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Institutional Fact Ribbon below Hero */}
        <div className="relative z-10 bg-[#0F294A] border-t border-white/12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-sm">
              <div className="flex flex-col">
                <span className="text-blue-200/80 text-xs">Institution Status</span>
                <span className="font-display font-bold text-white tabular-nums mt-0.5">
                  Govt. College · Est. 2022
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-blue-200/80 text-xs">Undergraduate Intake</span>
                <span className="font-display font-bold text-white tabular-nums mt-0.5">
                  4 B.E. Branches · 210 Seats
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-blue-200/80 text-xs">Complete 4-Year Fee</span>
                <span className="font-display font-bold text-orange-300 tabular-nums mt-0.5">
                  ₹1,63,440 Total Fee
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-blue-200/80 text-xs">Counseling Route</span>
                <span className="font-display font-bold text-white tabular-nums mt-0.5">
                  KCET · KEA Code E292
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About College */}
      <section id="about" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Campus Courtyard Photography */}
            <div className="lg:col-span-6">
              <div className="group relative h-full min-h-[340px] sm:min-h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-slate-100 border border-slate-200 shadow-sm">
                <img
                  src={COLLEGE_IMAGES.campus}
                  alt="Central campus courtyard at Government Engineering College Bidar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 border border-slate-200/90 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#EA580C]">Campus Location</p>
                    <p className="font-display font-bold text-[#0F294A] text-sm sm:text-base">
                      Mailoor, Bidar – Karnataka
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-medium text-slate-500">Established</p>
                    <p className="font-mono font-bold text-[#1D4ED8] text-base tabular-nums">
                      2022
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Overview */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                About Our Institution
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F294A] tracking-tight text-balance">
                Accessible Government Engineering Education in Bidar
              </h2>

              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-prose">
                Established in <strong className="text-[#0F294A] font-semibold">2022</strong> by the Government of Karnataka, <strong className="text-[#0F294A] font-semibold">Government Engineering College, Bidar</strong> stands at Mailoor, Bidar as a dedicated center for technical excellence in Kalyana Karnataka. Affiliated to Visvesvaraya Technological University (VTU), Belagavi and approved by AICTE, New Delhi, the institution brings industry-relevant undergraduate engineering degrees within reach of deserving students at transparent government tuition.
              </p>

              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-prose">
                With modern laboratories, supportive faculty mentors, and four future-focused Bachelor of Engineering programmes, GEC Bidar empowers students to build strong analytical skills and meaningful engineering careers.
              </p>

              {/* Clean Key Details Grid (no thick left border or nested cards-in-cards) */}
              <div className="mt-8 pt-7 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-[#0F294A] text-sm">Govt. College</p>
                    <p className="text-xs text-slate-500 mt-0.5">Govt. of Karnataka</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#EA580C] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-[#0F294A] text-sm">VTU &amp; AICTE</p>
                    <p className="text-xs text-slate-500 mt-0.5">Belagavi Affiliated</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-[#0F294A] text-sm">Mailoor, Bidar</p>
                    <p className="text-xs text-slate-500 mt-0.5">Karnataka 585403</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
