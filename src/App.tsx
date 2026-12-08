import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero.jsx';
import { LogoStrip } from './components/LogoStrip';
import { UseCasesDemo } from './components/UseCasesDemo.jsx';
import { AdminPanel } from './components/AdminPanel.jsx';
import { CodeIntegration } from './components/CodeIntegration.jsx';
import { Testimonial } from './components/Testimonial';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ.jsx';
import { Footer } from './components/Footer';
import { ApiKeyModal } from './components/ApiKeyModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'signup' | 'signin'>('signup');
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);

  const openAuthModal = (mode: 'signup' | 'signin', planName?: string) => {
    setModalMode(mode);
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBFBFA] text-[#18181B]">
        <Navbar onOpenAuthModal={(mode) => openAuthModal(mode)} />

        <main>
          <Hero onOpenAuthModal={(mode: 'signup' | 'signin') => openAuthModal(mode)} />
          <LogoStrip />
          <UseCasesDemo onOpenAuthModal={(mode: 'signup' | 'signin') => openAuthModal(mode)} />
          <AdminPanel onOpenAuthModal={(mode: 'signup' | 'signin') => openAuthModal(mode)} />
          <CodeIntegration />
          <Testimonial />
          <Pricing onSelectPlan={(plan) => openAuthModal('signup', plan)} />
          <FAQ />
        </main>

        <Footer onOpenAuthModal={(mode) => openAuthModal(mode)} />

        <ApiKeyModal
          open={modalOpen}
          mode={modalMode}
          planName={selectedPlan}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
