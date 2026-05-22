import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import gsap from 'gsap';

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [displayChildren, setDisplayChildren] = useState(children);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (location.pathname) {
      setIsAnimating(true);
      const wrapper = wrapperRef.current;
      if (wrapper) {
        gsap.to(wrapper, {
          duration: 0.4,
          ease: 'power2.inOut',
          y: -20,
          opacity: 0,
          onComplete: () => {
            setDisplayChildren(children);
            window.scrollTo(0, 0);
            gsap.fromTo(
              wrapper,
              { y: 20, opacity: 0 },
              {
                duration: 0.6,
                ease: 'power2.out',
                y: 0,
                opacity: 1,
                onComplete: () => setIsAnimating(false),
              }
            );
          },
        });
      }
    }
  }, [location.pathname]);

  useEffect(() => {
    if (!isAnimating) {
      setDisplayChildren(children);
    }
  }, [children, isAnimating]);

  return (
    <div ref={wrapperRef} className="page-wrapper">
      {displayChildren}
    </div>
  );
}
