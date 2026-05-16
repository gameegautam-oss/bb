import React from 'react';

interface AdSlotProps {
  type: string;
}

export default function AdSlot({ type }: AdSlotProps) {
  return (
    <div className="ad-slot" data-ad={type}>
      <div className="text-center p-4">
        <p className="mb-2 uppercase tracking-widest font-bold opacity-50">Advertisement</p>
        <div className="bg-gray-200 border border-gray-300 px-4 py-2 inline-block rounded">
          {type === 'leaderboard' ? '728 x 90' : 'Responsive Ad Unit'}
        </div>
      </div>
    </div>
  );
}
