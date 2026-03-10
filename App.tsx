import React from 'react';
import ITQuizApp from './components/ITQuizApp';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  return (
    <div className="antialiased text-slate-900">
      <ITQuizApp />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}