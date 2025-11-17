
import React from 'react';

export const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

export const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path d="M10 3.5c.41 0 .79.13 1.1.35l.42.28.28-.42A2.5 2.5 0 0113.5 2a2.5 2.5 0 011.77 4.27l-.28.42.42.28c.22.15.35.39.35.63a2.5 2.5 0 01-4.27 1.77l-.42-.28-.28.42A2.5 2.5 0 0110 11.5a2.5 2.5 0 01-1.77-4.27l.28-.42-.42-.28A.89.89 0 018 6.16a2.5 2.5 0 014.27-1.77l.42.28.28-.42A2.5 2.5 0 0010 3.5zM3.5 8c.41 0 .79.13 1.1.35l.42.28.28-.42A2.5 2.5 0 016.5 7a2.5 2.5 0 011.77 4.27l-.28.42.42.28c.22.15.35.39.35.63a2.5 2.5 0 01-4.27 1.77l-.42-.28-.28.42A2.5 2.5 0 013.5 16a2.5 2.5 0 01-1.77-4.27l.28-.42-.42-.28A.89.89 0 011 10.66a2.5 2.5 0 014.27-1.77l.42.28.28-.42A2.5 2.5 0 003.5 8z" />
  </svg>
);

export const LoadingSpinner: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);
