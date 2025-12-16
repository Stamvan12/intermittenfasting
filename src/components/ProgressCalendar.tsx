"use client";

import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import './Calendar.css';

// Helper to format date as YYYY-MM-DD
const formatDate = (date: Date) => {
  return date.toISOString().split('T')[0];
};

export default function ProgressCalendar() {
  const [completedDays, setCompletedDays] = useState<string[]>([]);

  // Load completed days from localStorage on client-side mount
  useEffect(() => {
    try {
      const savedDays = localStorage.getItem('completedFasts');
      if (savedDays) {
        setCompletedDays(JSON.parse(savedDays));
      }
    } catch (error) {
      console.error("Failed to parse completed fasts from localStorage", error);
    }
  }, []);

  // Function to add a class to completed days
  const tileClassName = ({ date, view }: { date: Date; view: string }) => {
    if (view === 'month') {
      const formattedDate = formatDate(date);
      if (completedDays.includes(formattedDate)) {
        return 'fast-completed';
      }
    }
    return null;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Progres Kalender</h2>
      <Calendar
        tileClassName={tileClassName}
        maxDetail="month"
        minDetail="year"
      />
    </div>
  );
}
