import React, { useEffect, useState } from 'react';

type StudioClockProps = {className?: string;};

export function StudioClock({ className = '' }: StudioClockProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const weekday = now.toLocaleDateString('en-GB', { weekday: 'long' });
  const time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <p className={`whitespace-nowrap text-[13px] leading-tight ${className}`} aria-label={`Local time ${weekday} ${time}, ${date}`}>
      <span className="block font-medium">{weekday}</span>
      <span className="block tabular-nums opacity-80">
        {time}
        <span aria-hidden="true"> — </span>
        {date}
      </span>
    </p>);

}