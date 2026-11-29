import { useEffect, useState } from 'react';

export const WIDTH = 1280;
export const HEIGHT = 720;

/** A picture of 1280 by 720 that is scaled to fit the window, as the slides are. */
export function Stage({ className = '', children }) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / WIDTH, window.innerHeight / HEIGHT));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <div className={`viewport ${className}`}>
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
