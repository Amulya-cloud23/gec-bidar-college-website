/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroAndAbout from './components/HeroAndAbout';
import CoursesAndWhyUs from './components/CoursesAndWhyUs';
import FacilitiesAndPrincipal from './components/FacilitiesAndPrincipal';
import GalleryContactFooter from './components/GalleryContactFooter';
import AdmissionModal from './components/AdmissionModal';

export default function App() {
  const [admissionModalOpen, setAdmissionModalOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState('cse');

  const handleOpenAdmission = (courseId = 'cse') => {
    setSelectedCourseId(courseId);
    setAdmissionModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onOpenAdmission={() => handleOpenAdmission('cse')} />

      <main className="flex-1">
        <HeroAndAbout onOpenAdmission={() => handleOpenAdmission('cse')} />
        <CoursesAndWhyUs
          onSelectCourseForAdmission={(courseId) => handleOpenAdmission(courseId)}
        />
        <FacilitiesAndPrincipal />
        <GalleryContactFooter onOpenAdmission={() => handleOpenAdmission('cse')} />
      </main>

      <AdmissionModal
        isOpen={admissionModalOpen}
        selectedCourseId={selectedCourseId}
        onClose={() => setAdmissionModalOpen(false)}
      />
    </div>
  );
}
