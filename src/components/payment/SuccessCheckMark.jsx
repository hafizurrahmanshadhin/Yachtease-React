import { Check } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const SuccessCheckmark = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => setAnimate(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`relative w-16 h-16 rounded-full bg-transparent ${
        animate ? 'scale-100' : 'scale-0'
      } transition-transform duration-500 ease-out flex items-center justify-center`}
    >
      <div
        className={`absolute inset-0 rounded-full border-4 border-emerald-500 ${
          animate ? 'scale-100 opacity-100' : 'scale-150 opacity-0'
        } transition-all duration-700 delay-300`}
      ></div>
      <Check
        size={32}
        className={`text-emerald-500 ${
          animate ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        } transition-all duration-500 delay-500`}
        strokeWidth={3}
      />
    </div>
  );
};

export default SuccessCheckmark;
