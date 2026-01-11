
import React, { useState, useEffect } from 'react';

const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set target date 3 days from now for demo
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 3);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ label, value }: { label: string; value: number }) => (
    <div className="flex flex-col items-center">
      <div className="bg-[#1e2235] w-14 h-14 md:w-20 md:h-20 rounded-xl flex items-center justify-center text-2xl md:text-3xl font-bold text-[#ff003c] border border-white/5 mb-1">
        {value.toString().padStart(2, '0')}
      </div>
      <span className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">{label}</span>
    </div>
  );

  return (
    <div className="flex gap-2 md:gap-4">
      <TimeUnit label="Ngày" value={timeLeft.days} />
      <TimeUnit label="Giờ" value={timeLeft.hours} />
      <TimeUnit label="Phút" value={timeLeft.minutes} />
      <TimeUnit label="Giây" value={timeLeft.seconds} />
    </div>
  );
};

export default CountdownTimer;
