"use client";

import { useState } from 'react';

interface OnboardingFormProps {
  onComplete: (data: { age: number; goal: string }) => void;
}

export default function OnboardingForm({ onComplete }: OnboardingFormProps) {
  const [age, setAge] = useState('');
  const [goal, setGoal] = useState('lose-weight');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ageNumber = parseInt(age, 10);
    if (!isNaN(ageNumber)) {
      onComplete({ age: ageNumber, goal });
    }
  };

  const inputStyle = "w-full p-3 border-2 border-foreground rounded-md bg-white focus:outline-none focus:bg-primary focus:shadow-neobrutal transition-all duration-150";
  const buttonStyle = "w-full p-3 font-bold bg-primary border-2 border-foreground rounded-md shadow-neobrutal transition-all duration-150 hover:scale-[1.02] active:shadow-none active:translate-x-1 active:translate-y-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="age" className="block text-sm font-bold mb-2">
          Berapa usia Anda?
        </label>
        <input
          type="number"
          id="age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className={inputStyle}
          placeholder="cth., 30"
          required
        />
      </div>
      <div>
        <label htmlFor="goal" className="block text-sm font-bold mb-2">
          Apa tujuan utama Anda?
        </label>
        <select
          id="goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className={inputStyle}
        >
          <option value="lose-weight">Turunkan Berat Badan</option>
          <option value="improve-health">Tingkatkan Kesehatan</option>
          <option value="longevity">Jangka Panjang</option>
        </select>
      </div>
      <button type="submit" className={buttonStyle}>
        Dapatkan Rencana Saya
      </button>
    </form>
  );
}
