'use client';

import React, { useId } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className = '', id, ...props }: InputProps) {
  const reactId = useId();
  const inputId = id || reactId;

  return (
    <div className="flex flex-col w-full gap-1">
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-text-secondary">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-4 py-3 bg-white text-text-primary rounded-xl border ${
          error ? 'border-primary-red focus:ring-primary-red' : 'border-text-muted/20 focus:border-primary-red focus:ring-primary-red/20'
        } focus:outline-none focus:ring-4 transition duration-200 placeholder:text-text-muted/50 ${className}`}
        {...props}
      />
      {error && <span className="text-sm font-medium text-primary-red">{error}</span>}
    </div>
  );
}
