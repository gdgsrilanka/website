'use client';

import { useEffect, useState } from 'react';

// Shows the date label, then swaps to a live "N days to go" in the browser.
export default function Countdown({ date, label, className }: { date: string; label: string; className?: string }) {
  const [text, setText] = useState(label);

  useEffect(() => {
    const [y, m, d] = date.split('-').map(Number);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const days = Math.round((new Date(y, m - 1, d).getTime() - today) / 86400000);
    if (days > 1) setText(`${days} days to go`);
    else if (days === 1) setText('Tomorrow');
    else if (days === 0) setText('Today');
  }, [date]);

  return <span className={className}>{text}</span>;
}
