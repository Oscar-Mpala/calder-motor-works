import { useEffect, useMemo, useRef, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MakesAndReviews } from './components/MakesAndReviews';
import { MobileEstimateBar } from './components/MobileEstimateBar';
import { Navbar } from './components/Navbar';
import { ServiceEstimator } from './components/ServiceEstimator';
import { ServiceMenu } from './components/ServiceMenu';
import { WorkshopStandard } from './components/WorkshopStandard';
import type { PartsQualityId, ServiceId, VehicleClassId } from './data/workshopData';
import { calculateEstimate, toggleServiceSelection } from './utils/estimator';

export default function App() {
  const [vehicleClass, setVehicleClass] = useState<VehicleClassId>('compact');
  const [partsQuality, setPartsQuality] = useState<PartsQualityId>('aftermarket');
  const [selectedJobIds, setSelectedJobIds] = useState<ServiceId[]>(['minor-service']);
  const [conflictNotice, setConflictNotice] = useState<string | null>(null);
  const [estimateLocked, setEstimateLocked] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const estimatorSectionRef = useRef<HTMLElement | null>(null);
  const bookingSectionRef = useRef<HTMLElement | null>(null);

  const estimate = useMemo(
    () => calculateEstimate(vehicleClass, selectedJobIds, partsQuality),
    [vehicleClass, selectedJobIds, partsQuality]
  );

  useEffect(() => {
    const updateMobileBarVisibility = () => {
      const estimatorEl = estimatorSectionRef.current;
      const bookingEl = bookingSectionRef.current;
      if (!estimatorEl || !bookingEl) return;

      const vh = window.innerHeight;
      const estimatorRect = estimatorEl.getBoundingClientRect();
      const bookingRect = bookingEl.getBoundingClientRect();

      // Only reveal once the user scrolls into the Estimator section,
      // and hide cleanly once the Booking Form enters the viewport.
      const reachedEstimator = estimatorRect.top <= vh * 0.72;
      const reachedBooking = bookingRect.top <= vh * 0.68;

      setShowMobileBar(reachedEstimator && !reachedBooking);
    };

    updateMobileBarVisibility();
    window.addEventListener('scroll', updateMobileBarVisibility, { passive: true });
    window.addEventListener('resize', updateMobileBarVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateMobileBarVisibility);
      window.removeEventListener('resize', updateMobileBarVisibility);
    };
  }, []);

  const handleToggleJob = (id: ServiceId) => {
    const result = toggleServiceSelection(selectedJobIds, id);
    setSelectedJobIds(result.nextIds);
    setConflictNotice(result.conflictNotice);
    setEstimateLocked(false);
  };

  const handleRemoveJob = (id: ServiceId) => {
    setSelectedJobIds((prev) => prev.filter((item) => item !== id));
    setConflictNotice(null);
    setEstimateLocked(false);
  };

  const handleSelectVehicleClass = (cls: VehicleClassId) => {
    setVehicleClass(cls);
  };

  const handleSelectPartsQuality = (quality: PartsQualityId) => {
    setPartsQuality(quality);
  };

  const handleResetEstimate = () => {
    setSelectedJobIds([]);
    setConflictNotice(null);
    setEstimateLocked(false);
  };

  const handleLockAndBook = () => {
    setEstimateLocked(true);
    bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111418]">
      <Navbar />

      <main>
        <Hero />

        <ServiceMenu
          selectedJobIds={selectedJobIds}
          onToggleJob={handleToggleJob}
        />

        <ServiceEstimator
          sectionRef={estimatorSectionRef}
          vehicleClass={vehicleClass}
          partsQuality={partsQuality}
          selectedJobIds={selectedJobIds}
          estimate={estimate}
          conflictNotice={conflictNotice}
          onSelectVehicleClass={handleSelectVehicleClass}
          onSelectPartsQuality={handleSelectPartsQuality}
          onToggleJob={handleToggleJob}
          onRemoveJob={handleRemoveJob}
          onReset={handleResetEstimate}
          onLockAndBook={handleLockAndBook}
        />

        <WorkshopStandard />

        <MakesAndReviews />

        <BookingSection
          sectionRef={bookingSectionRef}
          estimate={estimate}
          estimateLocked={estimateLocked}
          onClearEstimate={handleResetEstimate}
        />
      </main>

      <Footer />

      <MobileEstimateBar
        estimate={estimate}
        visible={showMobileBar}
        onJumpToBook={handleLockAndBook}
      />
    </div>
  );
}
