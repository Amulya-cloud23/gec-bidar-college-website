import { useState } from 'react';
import {
  Cpu,
  Sparkles,
  Radio,
  Building2,
  Landmark,
  IndianRupee,
  Users,
  Award,
  BookOpen,
  FlaskConical,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { COURSES, WHY_CHOOSE_ITEMS, type CourseItem } from '../data/collegeData';

interface CoursesAndWhyUsProps {
  onSelectCourseForAdmission: (courseId: string) => void;
}

function CourseIcon({ name }: { name: CourseItem['iconName'] }) {
  switch (name) {
    case 'cpu':
      return <Cpu className="w-6 h-6" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-6 h-6" aria-hidden="true" />;
    case 'radio':
      return <Radio className="w-6 h-6" aria-hidden="true" />;
    case 'building':
      return <Building2 className="w-6 h-6" aria-hidden="true" />;
  }
}

function WhyChooseIcon({ name }: { name: (typeof WHY_CHOOSE_ITEMS)[number]['iconName'] }) {
  switch (name) {
    case 'landmark':
      return <Landmark className="w-5 h-5" aria-hidden="true" />;
    case 'indianRupee':
      return <IndianRupee className="w-5 h-5" aria-hidden="true" />;
    case 'users':
      return <Users className="w-5 h-5" aria-hidden="true" />;
    case 'award':
      return <Award className="w-5 h-5" aria-hidden="true" />;
    case 'bookOpen':
      return <BookOpen className="w-5 h-5" aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className="w-5 h-5" aria-hidden="true" />;
  }
}

export default function CoursesAndWhyUs({ onSelectCourseForAdmission }: CoursesAndWhyUsProps) {
  const [branchFilter, setBranchFilter] = useState<'all' | 'computing' | 'core'>('all');

  const filteredCourses = COURSES.filter((course) => {
    if (branchFilter === 'computing') return course.id === 'cse' || course.id === 'aids';
    if (branchFilter === 'core') return course.id === 'ece' || course.id === 'civil';
    return true;
  });

  return (
    <>
      {/* 4. Our Courses — 4 Colourful Menu Cards */}
      <section id="courses" className="py-16 lg:py-24 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                Academic Programmes
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F294A] tracking-tight text-balance">
                Our B.E. Engineering Courses
              </h2>
              <p className="mt-3 text-base text-slate-600 max-w-2xl">
                Four AICTE-approved Bachelor of Engineering degrees under VTU Belagavi with transparent government fees and KCET admission (KEA Code <span className="font-mono font-semibold text-[#0F294A]">E292</span>).
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="group"
              aria-label="Filter courses by stream"
              className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start md:self-auto shrink-0"
            >
              <button
                type="button"
                onClick={() => setBranchFilter('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  branchFilter === 'all'
                    ? 'bg-[#0F294A] text-white'
                    : 'text-slate-600 hover:text-[#0F294A]'
                }`}
              >
                All Branches (210)
              </button>
              <button
                type="button"
                onClick={() => setBranchFilter('computing')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  branchFilter === 'computing'
                    ? 'bg-[#0F294A] text-white'
                    : 'text-slate-600 hover:text-[#0F294A]'
                }`}
              >
                Computing &amp; AI
              </button>
              <button
                type="button"
                onClick={() => setBranchFilter('core')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  branchFilter === 'core'
                    ? 'bg-[#0F294A] text-white'
                    : 'text-slate-600 hover:text-[#0F294A]'
                }`}
              >
                ECE &amp; Civil
              </button>
            </div>
          </div>

          {/* 4 Colourful Menu Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className={`group rounded-2xl bg-white border ${course.accentBorder} overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 shadow-sm`}
              >
                {/* Colourful Menu Header */}
                <div className={`${course.accentHeader} p-6 text-white`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-white/18 backdrop-blur-sm flex items-center justify-center shrink-0">
                        <CourseIcon name={course.iconName} />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-white/85">
                          Branch Code: {course.code} <span aria-hidden="true">·</span> {course.duration}
                        </p>
                        <h3 className="font-display font-bold text-xl sm:text-[22px] leading-snug mt-0.5">
                          {course.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {course.summary}
                    </p>

                    {/* Structured Menu Pricing & Seat Specs */}
                    <div className={`mt-5 rounded-xl ${course.accentBg} p-4 grid grid-cols-3 gap-3 border ${course.accentBorder}`}>
                      <div>
                        <p className="text-xs text-slate-500">Intake</p>
                        <p className="font-display font-extrabold text-base sm:text-lg text-[#0F294A] tabular-nums mt-0.5">
                          {course.seats} Seats
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Duration</p>
                        <p className="font-display font-extrabold text-base sm:text-lg text-[#0F294A] tabular-nums mt-0.5">
                          {course.duration}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Total Fee</p>
                        <p className={`font-display font-extrabold text-base sm:text-lg ${course.accentText} tabular-nums mt-0.5`}>
                          Rs {course.totalFees.replace('₹', '')}
                        </p>
                      </div>
                    </div>

                    {/* Clean Curriculum Highlights */}
                    <ul className="mt-5 space-y-2">
                      {course.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                          <Check className={`w-4 h-4 shrink-0 ${course.accentText}`} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm font-semibold text-slate-700">
                      {course.admissionMode}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectCourseForAdmission(course.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-display font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${course.buttonClass}`}
                    >
                      <span>Apply via KCET</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section id="why-us" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
              Why Choose GEC Bidar
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F294A] tracking-tight text-balance">
              Public Engineering Value Without Compromise
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Six core advantages that make Government Engineering College, Bidar a smart choice for Karnataka engineering aspirants.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const isOrange = idx % 2 === 1;
              return (
                <div
                  key={item.id}
                  className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        isOrange
                          ? 'bg-orange-100 text-[#EA580C]'
                          : 'bg-blue-100 text-[#1D4ED8]'
                      }`}
                    >
                      <WhyChooseIcon name={item.iconName} />
                    </div>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {item.kicker}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#0F294A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
