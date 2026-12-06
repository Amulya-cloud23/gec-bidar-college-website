import { useEffect, useState, type FormEvent } from 'react';
import {
  MapPin,
  Clock,
  GraduationCap,
  CheckCircle2,
  Download,
  Maximize2,
  X,
  Send,
} from 'lucide-react';
import {
  COURSES,
  GALLERY_ITEMS,
  buildStandaloneHtmlDocument,
  type GalleryItem,
} from '../data/collegeData';

interface GalleryContactFooterProps {
  onOpenAdmission: () => void;
}

export default function GalleryContactFooter({ onOpenAdmission }: GalleryContactFooterProps) {
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'campus' | 'academics' | 'students'>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  // Contact form state
  const [name, setName] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [branch, setBranch] = useState('cse');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhoto(null);
      }
    };
    if (activePhoto) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  const filteredGallery = GALLERY_ITEMS.filter((item) =>
    galleryFilter === 'all' ? true : item.category === galleryFilter
  );

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contactInput.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isPhone = /^[0-9+\-\s]{10,15}$/.test(trimmedContact);
    if (!isEmail && !isPhone) {
      setFormError('Please provide a valid 10-digit mobile number or email address.');
      return;
    }
    if (trimmedMessage.length < 5) {
      setFormError('Please include a brief note or admission question.');
      return;
    }

    setFormError('');
    setSubmitted(true);
  };

  const handleDownloadHtml = () => {
    const html = buildStandaloneHtmlDocument();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'gec-bidar-website.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* 8. Campus Gallery */}
      <section id="gallery" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                Campus Life
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F294A] tracking-tight text-balance">
                Campus Photo Gallery
              </h2>
              <p className="mt-3 text-base text-slate-600 max-w-2xl">
                Explore our college building, campus courtyard, computer lab, library, classroom, and students at Mailoor, Bidar.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter campus photos"
              className="inline-flex items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-xl self-start md:self-auto shrink-0"
            >
              {(['all', 'campus', 'academics', 'students'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    galleryFilter === cat
                      ? 'bg-[#0F294A] text-white'
                      : 'text-slate-600 hover:text-[#0F294A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActivePhoto(item)}
                className="group text-left rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-blue-100 to-slate-100">
                  <img
                    src={item.image}
                    alt={`${item.title} at Government Engineering College Bidar`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-110 ${
                      item.imageClass ?? 'object-cover'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081C3A]/85 via-[#081C3A]/20 to-transparent"
                  />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/95 text-[#0F294A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <p className="text-xs font-medium text-orange-300 capitalize">
                      {item.category}
                    </p>
                    <h3 className="font-display font-bold text-lg sm:text-xl mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-blue-100/90 mt-1 line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Lightbox Dialog */}
        {activePhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActivePhoto(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/95 text-[#0F294A] flex items-center justify-center shadow-md hover:bg-orange-50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="max-h-[75vh] w-full bg-slate-950 flex items-center justify-center overflow-hidden">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[75vh] object-contain"
                />
              </div>
              <div className="p-5 sm:p-6 bg-white">
                <p className="text-xs font-semibold text-[#EA580C] capitalize">
                  {activePhoto.category}
                </p>
                <h3 className="font-display font-bold text-xl text-[#0F294A] mt-0.5">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{activePhoto.caption}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 9. Contact & Admissions Desk */}
      <section id="contact" className="py-16 lg:py-24 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Campus Address & Counseling Details */}
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
                Contact &amp; Admissions
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F294A] tracking-tight text-balance">
                Visit Mailoor Campus or Send an Enquiry
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Have questions about KCET Option Entry, KEA Code <span className="font-mono font-semibold text-[#0F294A]">E292</span>, fee payment, or campus facilities? Reach out to our admissions helpdesk.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-100 text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-[#0F294A]">
                      Campus Address
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Government Engineering College, Bidar<br />
                      Mailoor, Bidar – 585403, Karnataka
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-[#0F294A]">
                      KEA &amp; University Details
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">
                      KEA Counseling Code: <span className="font-mono font-semibold text-[#0F294A]">E292</span><br />
                      Affiliated to VTU Belagavi · Approved by AICTE
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-100 text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-[#0F294A]">
                      Office &amp; Counseling Hours
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Monday – Saturday · 10:00 AM to 5:00 PM<br />
                      Closed on 2nd Saturday &amp; Public Holidays
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onOpenAdmission}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F294A] hover:bg-[#1E3A8A] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  Open KCET 2026 Admission Checklist
                </button>
              </div>
            </div>

            {/* Interactive Contact & Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                {submitted ? (
                  <div className="py-10 text-center">
                    <div className="w-14 h-14 rounded-full bg-blue-50 text-[#1D4ED8] flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-[#0F294A]">
                      Admission Enquiry Recorded
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-md mx-auto">
                      Thank you, <strong className="text-[#0F294A]">{name}</strong>. Your enquiry for{' '}
                      <strong className="text-[#1D4ED8]">
                        {COURSES.find((c) => c.id === branch)?.title}
                      </strong>{' '}
                      has been noted. Please keep your KCET verification documents ready for KEA Code <span className="font-mono font-semibold">E292</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setContactInput('');
                        setMessage('');
                      }}
                      className="mt-6 px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                    <div>
                      <h3 className="font-display font-bold text-xl text-[#0F294A]">
                        Admission &amp; Campus Enquiry Form
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Ask about B.E. intake, KCET counseling, or hostel guidance for 2026–27.
                      </p>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-xl bg-orange-50 border border-orange-200 text-sm font-medium text-[#C2410C]"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-[#0F294A] mb-1.5">
                          Student / Parent Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Kiran Patil"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-info" className="block text-sm font-medium text-[#0F294A] mb-1.5">
                          Mobile Number or Email
                        </label>
                        <input
                          id="contact-info"
                          type="text"
                          value={contactInput}
                          onChange={(e) => setContactInput(e.target.value)}
                          placeholder="e.g. 9876543210 or email"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-branch" className="block text-sm font-medium text-[#0F294A] mb-1.5">
                        Preferred B.E. Branch
                      </label>
                      <select
                        id="contact-branch"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
                      >
                        {COURSES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title} ({c.seats} Seats)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-[#0F294A] mb-1.5">
                        Your Query
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ask about KCET cutoff guidance, fee structure, or hostel availability..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-bold text-sm transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081C3A] text-blue-100/90 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <p className="font-display font-extrabold text-xl text-white">
                Government Engineering College, Bidar
              </p>
              <p className="mt-2 text-sm text-blue-200/80 max-w-md leading-relaxed">
                Mailoor, Bidar – 585403, Karnataka. Established 2022 by the Government of Karnataka. Affiliated to VTU Belagavi · Approved by AICTE · KEA Code E292.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="font-display font-bold text-sm text-white mb-3">Quick Links</p>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-blue-200/85">
                <a href="#home" className="hover:text-orange-300 transition-colors">Home</a>
                <a href="#about" className="hover:text-orange-300 transition-colors">About College</a>
                <a href="#courses" className="hover:text-orange-300 transition-colors">Our Courses</a>
                <a href="#facilities" className="hover:text-orange-300 transition-colors">Facilities</a>
                <a href="#gallery" className="hover:text-orange-300 transition-colors">Gallery</a>
                <a href="#contact" className="hover:text-orange-300 transition-colors">Contact</a>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="font-display font-bold text-sm text-white mb-3">
                Offline Single-HTML Copy
              </p>
              <p className="text-xs text-blue-200/80 mb-3">
                Save a standalone single-file HTML version of this college portal.
              </p>
              <button
                type="button"
                onClick={handleDownloadHtml}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/18 border border-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-orange-300" aria-hidden="true" />
                <span>Download Single HTML</span>
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/70">
            <p>© {new Date().getFullYear()} Government Engineering College, Bidar. All rights reserved.</p>
            <p className="font-mono">VTU Belagavi · AICTE Approved · KEA Code E292</p>
          </div>
        </div>
      </footer>
    </>
  );
}
