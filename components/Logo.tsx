import React from 'react';

/** The mark from public/logo.svg in one colour, so it works on every background. */
export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 128 128" fill="currentColor" aria-hidden="true" className={className}>
    <path opacity="0.62" d="M42.9,4.5h37.4l-38.8,115c-.8,2.4-3.1,4.1-5.6,4.1H6.8c-1.9,0-3.7-.9-4.8-2.5-1.1-1.6-1.4-3.6-.8-5.4L37.3,8.5c.8-2.4,3.1-4.1,5.6-4.1h0Z" />
    <path opacity="0.62" d="M97.3,81.6h-59.3c-1.5,0-2.7,1.2-2.7,2.7,0,.8.3,1.5.9,2l38.1,35.6c1.1,1,2.6,1.6,4.1,1.6h33.6l-14.6-41.9Z" />
    <path d="M90.7,8.5c-.8-2.4-3.1-4-5.6-4h-41.7c2.6,0,4.8,1.6,5.6,4l36.2,107.2c1.1,3.1-.6,6.5-3.7,7.5-.6.2-1.3.3-1.9.3h41.7c3.3,0,6-2.7,6-6,0-.6-.1-1.3-.3-1.9L90.7,8.5Z" />
  </svg>
);
