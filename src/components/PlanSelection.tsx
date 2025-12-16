"use client";

import PlanCard from "./PlanCard";

interface PlanSelectionProps {
  recommendedHours: number;
  onPlanSelected: (duration: number) => void;
}

const fastingPlans = [
  {
    name: "14 Jam",
    duration: 14,
    description: "Titik awal yang bagus untuk pemula. Membantu tubuh Anda terbiasa berpuasa.",
  },
  {
    name: "16 Jam",
    duration: 16,
    description: "Metode paling populer. Ideal untuk menurunkan berat badan secara konsisten dan kesehatan metabolisme.",
  },
  {
    name: "18 Jam",
    duration: 18,
    description: "Tingkat menengah yang dapat mempercepat pembakaran lemak dan perbaikan sel (autophagy).",
  },
  {
    name: "20 Jam",
    duration: 20,
    description: "Metode lanjutan, juga dikenal sebagai Diet Prajurit. Untuk yang sudah berpengalaman.",
  },
];

export default function PlanSelection({ recommendedHours, onPlanSelected }: PlanSelectionProps) {
  return (
    <div className="w-full max-w-sm space-y-6">
      <div>
        <h2 className="text-center text-3xl font-bold">Pilih Rencana Anda</h2>
        <p className="text-center text-foreground">
          Pilih rencana puasa yang sesuai dengan gaya hidup Anda.
        </p>
      </div>
      <div className="space-y-4">
        {fastingPlans.map((plan) => (
          <PlanCard
            key={plan.name}
            {...plan}
            isRecommended={plan.duration === recommendedHours}
            onSelect={onPlanSelected}
          />
        ))}
      </div>
    </div>
  );
}
