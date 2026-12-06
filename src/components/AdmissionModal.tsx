import { useEffect, useState, type FormEvent } from 'react';
import { X, CheckCircle2, FileText, GraduationCap } from 'lucide-react';
import { COURSES } from '../data/collegeData';

interface AdmissionModalProps {
  isOpen: boolean;
  selectedCourseId: string;
  onClose: () => void;
}

const REQUIRED_DOCUMENTS = [
  'KCET 2026 Rank Card & KEA Allotment Order (Code E292)',
  'SSLC (10th) & 2nd PUC (12th) Original Marks Cards',
  'Study Certificate (7 Years in Karnataka, if applicable)',
  'Transfer Certificate (TC) & Conduct Certificate',
  'Caste / Income / Kalyana Karnataka (371J) Certificate if claimed',
  'Aadhaar Card Copy & 4 Recent Passport Photographs',
];

export default function AdmissionModal({
  isOpen,
  selectedCourseId,
  onClose,
}: AdmissionModalProps) {
  const [branchId, setBranchId] = useState(selectedCourseId || 'cse');
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [kcetRank, setKcetRank] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedCourseId) {
      setBranchId(selectedCourseId);
    }
  }, [selectedCourseId]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedCourse = COURSES.find((c) => c.id === branchId) ?? COURSES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (studentName.trim().length < 2) {
      setError('Please enter the student name.');
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F294A] via-[#1D4ED8] to-[#EA580C] p-6 text-white flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-orange-200 tracking-wide">
              KEA Counseling Code: E292 · VTU Belagavi
            </p>
            <h2
              id="admission-modal-title"
              className="font-display font-extrabold text-2xl mt-1"
            >
              Admissions Open 2026 — GEC Bidar
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admission guide"
            className="w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-6 max-h-[78vh] overflow-y-auto">
          {/* Quick Summary Strip */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-center sm:text-left">
            <div>
              <p className="text-xs text-slate-500">Admission Mode</p>
              <p className="font-display font-bold text-sm sm:text-base text-[#0F294A]">
                Through KCET
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Total 4-Year Fee</p>
              <p className="font-display font-bold text-sm sm:text-base text-[#EA580C] tabular-nums">
                Rs 1,63,440
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">KEA College Code</p>
              <p className="font-mono font-bold text-sm sm:text-base text-[#1D4ED8]">
                E292
              </p>
            </div>
          </div>

          {/* Document Checklist */}
          <div>
            <div className="flex items-center gap-2 text-[#0F294A] font-display font-bold text-base mb-3">
              <FileText className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
              <h3>Documents for KEA Reporting</h3>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-600">
              {REQUIRED_DOCUMENTS.map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Interest Registration */}
          <div className="pt-5 border-t border-slate-200">
            {submitted ? (
              <div className="p-5 rounded-xl bg-blue-50 border border-blue-200 text-center">
                <GraduationCap className="w-8 h-8 text-[#1D4ED8] mx-auto mb-2" aria-hidden="true" />
                <p className="font-display font-bold text-lg text-[#0F294A]">
                  Interest Registered for {selectedCourse.shortTitle}
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Thank you, {studentName}. Remember to select <strong className="font-mono text-[#0F294A]">E292</strong> during KEA KCET 2026 option entry.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="mt-4 px-5 py-2 rounded-lg bg-[#0F294A] text-white text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h3 className="font-display font-bold text-base text-[#0F294A]">
                  Request KCET 2026 Counseling Guidance
                </h3>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[#C2410C] bg-orange-50 px-3 py-2 rounded-lg border border-orange-200">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="modal-branch" className="block text-xs font-semibold text-slate-700 mb-1">
                      B.E. Branch Preference
                    </label>
                    <select
                      id="modal-branch"
                      value={branchId}
                      onChange={(e) => setBranchId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title} ({c.seats} Seats)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="modal-rank" className="block text-xs font-semibold text-slate-700 mb-1">
                      KCET Rank (Optional)
                    </label>
                    <input
                      id="modal-rank"
                      type="text"
                      value={kcetRank}
                      onChange={(e) => setKcetRank(e.target.value)}
                      placeholder="e.g. 24500 or Appearing 2026"
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="modal-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      Student Name
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="modal-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile"
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-bold text-sm transition-colors cursor-pointer"
                  >
                    Request Admission Callback
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
