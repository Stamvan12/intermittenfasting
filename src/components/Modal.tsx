"use client";

import { ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-foreground/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div 
        className="bg-background p-6 border-2 border-foreground rounded-md shadow-neobrutal w-full max-w-md m-4 relative"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-2xl font-bold hover:text-accent"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}
