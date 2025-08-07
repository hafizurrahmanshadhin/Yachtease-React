import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

function PostSuccessfulModal({
  children,
  width = 'max-w-[748px]',
  className,
  ...props
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      className={cn(
        'w-full h-screen fixed inset-0 flex items-center justify-center bg-black/60 shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]',
        className
      )}
    >
      <div
        {...props}
        className={`bg-[#071218] w-full ${width} p-6 rounded-md border border-white/20 relative max-h-screen overflow-y-auto scrollbar-hide
                transition-all duration-300 ease-out transform 
                ${
                  isVisible
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 -translate-y-5 scale-95'
                }`}
      >
        {children}
      </div>
    </section>
  );
}

export default PostSuccessfulModal;
