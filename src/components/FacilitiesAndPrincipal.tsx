import { useState } from 'react';
import {
  BookOpen,
  Monitor,
  Laptop,
  Trophy,
  Wifi,
  BedDouble,
  Utensils,
  Quote,
} from 'lucide-react';
import { COLLEGE_IMAGES, FACILITIES, type FacilityItem } from '../data/collegeData';

function FacilityIcon({ name }: { name: FacilityItem['iconName'] }) {
  switch (name) {
    case 'bookOpen':
      return <BookOpen className="w-5 h-5" aria-hidden="true" />;
    case 'monitor':
      return <Monitor className="w-5 h-5" aria-hidden="true" />;
    case 'laptop':
      return <Laptop className="w-5 h-5" aria-hidden="true" />;
    case 'trophy':
      return <Trophy className="w-5 h-5" aria-hidden="true" />;
    case 'wifi':
      return <Wifi className="w-5 h-5" aria-hidden="true" />;
    case 'bed':
      return <BedDouble className="w-5 h-5" aria-hidden="true" />;
    case 'utensils':
      return <Utensils className="w-5 h-5" aria-hidden="true" />;
  }
}

export default function FacilitiesAndPrincipal() {
  const [facilityFilter, setFacilityFilter] = useState<'all' | 'academic' | 'campus'>('all');

  const visibleFacilities = FACILITIES.filter((f) => {
    if (facilityFilter === 'all') return true;
    return f.category === facilityFilter;
  });

  const featuredFacilities = visibleFacilities.filter((f) => Boolean(f.image));
  const supportingFacilities = visibleFacilities.filter((f) => !f.image);

  return (
    <>
      {/* 6. Facilities */}
      <section id="facilities" className="py-16 lg:py-24 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                Campus Infrastructure
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F294A] tracking-tight text-balance">
                Student Facilities at Mailoor Campus
              </h2>
              <p className="mt-3 text-base text-slate-600 max-w-2xl">
                Designed to support both focused academic study and balanced everyday student life across library, computing, WiFi, hostel, canteen, and sports.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter campus facilities"
              className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start md:self-auto shrink-0"
            >
              <button
                type="button"
                onClick={() => setFacilityFilter('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  facilityFilter === 'all'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-slate-600 hover:text-[#0F294A]'
                }`}
              >
                All (7)
              </button>
              <button
                type="button"
                onClick={() => setFacilityFilter('academic')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  facilityFilter === 'academic'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-slate-600 hover:text-[#0F294A]'
                }`}
              >
                Academic &amp; Labs
              </button>
              <button
                type="button"
                onClick={() => setFacilityFilter('campus')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  facilityFilter === 'campus'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-slate-600 hover:text-[#0F294A]'
                }`}
              >
                Campus Life
              </button>
            </div>
          </div>

          {/* Photo-Led Facility Cards */}
          {featuredFacilities.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {featuredFacilities.map((facility) => (
                <article
                  key={facility.id}
                  className="group rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-blue-100 to-slate-100">
                    <img
                      src={facility.image}
                      alt={`${facility.title} at Government Engineering College Bidar`}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${facility.imageClass ?? 'object-cover'}`}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-medium text-[#EA580C]">
                          {facility.meta}
                        </span>
                        <span className="text-[#1D4ED8]">
                          <FacilityIcon name={facility.iconName} />
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-[#0F294A]">
                        {facility.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {facility.detail}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Supporting Facilities Strip (Sports Ground, WiFi, Hostel, Canteen) */}
          {supportingFacilities.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {supportingFacilities.map((facility, idx) => {
                const isOrange = idx % 2 === 0;
                return (
                  <article
                    key={facility.id}
                    className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isOrange
                              ? 'bg-orange-50 text-[#EA580C]'
                              : 'bg-blue-50 text-[#1D4ED8]'
                          }`}
                        >
                          <FacilityIcon name={facility.iconName} />
                        </div>
                        <h3 className="font-display font-bold text-base text-[#0F294A]">
                          {facility.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {facility.detail}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                      {facility.meta}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 7. Principal Message */}
      <section id="principal" className="py-16 lg:py-24 bg-[#0F294A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Portrait Column */}
            <div className="lg:col-span-4">
              <div className="max-w-sm mx-auto lg:mx-0">
                <div className="group aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-[#1E3A8A] to-[#0A2246] border border-white/15 shadow-lg">
                  <img
                    src={COLLEGE_IMAGES.principal}
                    alt="Principal of Government Engineering College Bidar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-display font-bold text-lg text-white">
                    Office of the Principal
                  </p>
                  <p className="text-sm text-blue-200">
                    Government Engineering College, Mailoor, Bidar
                  </p>
                </div>
              </div>
            </div>

            {/* Message Column */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-orange-300 text-sm font-semibold mb-4">
                <Quote className="w-5 h-5" aria-hidden="true" />
                <span>Principal&apos;s Message</span>
              </div>

              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight text-balance">
                Shaping Skilled, Ethical Engineers for Tomorrow
              </h2>

              <div className="mt-6 space-y-4 text-base sm:text-lg text-blue-100/95 leading-relaxed max-w-prose">
                <p>
                  &ldquo;Welcome to Government Engineering College, Bidar. Established by the Government of Karnataka in 2022, our institution carries a clear purpose: to make high-standard VTU engineering education accessible, practical, and deeply rewarding for aspiring students across Bidar and Karnataka.&rdquo;
                </p>
                <p>
                  &ldquo;Whether you choose Computer Science, Artificial Intelligence &amp; Data Science, Electronics &amp; Communication, or Civil Engineering, our faculty and laboratories are committed to mentoring you from foundational concepts to real-world problem solving.&rdquo;
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm text-blue-200">
                <span>Affiliated to VTU Belagavi · Approved by AICTE</span>
                <span className="font-mono font-semibold text-orange-300">
                  KEA Code: E292
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
