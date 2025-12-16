"use client";

import { useState } from "react";
import OnboardingForm from "../components/OnboardingForm";
import Timer from "../components/Timer";
import TipCard from "../components/TipCard";
import PlanSelection from "../components/PlanSelection";
import ProgressCalendar from "../components/ProgressCalendar";
import Modal from "../components/Modal";
import { sendNotification, playAlarmSound } from "../utils/notifications";

type View = "onboarding" | "plan_selection" | "timer";

interface UserData {
  age: number;
  goal: string;
}

export default function Home() {
  const [view, setView] = useState<View>("onboarding");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [recommendedHours, setRecommendedHours] = useState(16);
  const [fastingHours, setFastingHours] = useState(16);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  
  const [renderTrigger, setRenderTrigger] = useState(0); 

  const handleOnboardingComplete = (data: UserData) => {
    const recommended = data.age < 20 ? 14 : 16;
    setRecommendedHours(recommended);
    setUserData(data);
    setView("plan_selection");
  };

  const handlePlanSelected = (duration: number) => {
    setFastingHours(duration);
    setView("timer");
  };

  const handleFastComplete = () => {
    // 1. Send notification and play sound
    sendNotification("Puasa Selesai!", "Selamat! Anda telah berhasil menyelesaikan sesi puasa Anda.");
    playAlarmSound();

    // 2. Save progress to localStorage
    const today = new Date().toISOString().split('T')[0];
    try {
      const savedDaysJSON = localStorage.getItem('completedFasts');
      const savedDays = savedDaysJSON ? JSON.parse(savedDaysJSON) : [];
      if (!savedDays.includes(today)) {
        const updatedDays = [...savedDays, today];
        localStorage.setItem('completedFasts', JSON.stringify(updatedDays));
        setRenderTrigger(prev => prev + 1);
      }
    } catch (error) {
      console.error("Failed to update localStorage", error);
    }
  };
  
  const renderView = () => {
    const buttonStyle = "w-full p-3 font-bold border-2 border-foreground rounded-md shadow-neobrutal transition-transform hover:scale-[1.02] active:shadow-none active:translate-x-1 active:translate-y-1";

    switch (view) {
      case "onboarding":
        return (
          <>
            <div>
              <h1 className="text-center text-4xl font-bold">
                Puasa Intermiten
              </h1>
              <p className="text-center text-foreground">
                Asisten cerdas puasamu.
              </p>
            </div>
            <OnboardingForm onComplete={handleOnboardingComplete} />
          </>
        );
      case "plan_selection":
        return (
          <PlanSelection
            recommendedHours={recommendedHours}
            onPlanSelected={handlePlanSelected}
          />
        );
      case "timer":
        return (
          <>
            <Timer 
              fastingHours={fastingHours} 
              onFastComplete={handleFastComplete} 
            />
            <div className="space-y-4">
              <TipCard
                title="Tahukah Anda?"
                content="Tetap terhidrasi adalah kunci! Minum air, kopi hitam, atau teh selama puasa dapat membantu mengelola rasa lapar."
              />
              <button 
                onClick={() => setIsCalendarOpen(true)}
                className={`${buttonStyle} bg-white`}
              >
                Lihat Progres Kalender
              </button>
              <button 
                onClick={() => setView('plan_selection')} 
                className="w-full text-center text-sm text-foreground hover:text-foreground pt-2"
              >
                Pilih rencana lain
              </button>
            </div>
          </>
        );
      default:
        return null;
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8 animate-fadeIn" key={view}>
        {renderView()}
      </div>
      <Modal isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)}>
        <ProgressCalendar key={renderTrigger} />
      </Modal>
    </main>
  );
}
