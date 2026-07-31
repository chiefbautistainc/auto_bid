'use client';

import React from 'react';

interface Step5Props {
  data: any;
  updateData: (fields: Partial<any>) => void;
  onNext: () => void;
  onBack: () => void;
}

const TIME_SLOTS = [
  { id: 'morning', label: 'Morning (8:00 AM - 12:00 PM)' },
  { id: 'afternoon', label: 'Afternoon (12:00 PM - 4:00 PM)' },
];

export function Step5Scheduling({ data, updateData, onNext, onBack }: Step5Props) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Step 5: Schedule Reservation & Site Access</h2>
        <p className="text-xs text-slate-500 mt-1">
          Select your preferred start date and arrival window for on-site execution.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Preferred Start Date
          </label>
          <input
            type="date"
            min={minDate}
            value={data.preferredDate || ''}
            onChange={(e) => updateData({ preferredDate: e.target.value })}
            className="w-full rounded-md border border-slate-300 p-2 text-sm font-semibold focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Arrival Time Window
          </label>
          <select
            value={data.preferredTimeSlot || ''}
            onChange={(e) => updateData({ preferredTimeSlot: e.target.value })}
            className="w-full rounded-md border border-slate-300 p-2 text-sm font-semibold focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">-- Select Arrival Window --</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot.id} value={slot.label}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2 pt-2">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
          Property Access & Parking Instructions (Optional)
        </label>
        <textarea
          rows={3}
          value={data.accessInstructions || ''}
          onChange={(e) => updateData({ accessInstructions: e.target.value })}
          placeholder="e.g., Gate code is #1234. Parking in driveway permitted."
          className="w-full rounded-md border border-slate-300 p-2.5 text-sm"
        />
      </div>

      <div className="pt-4 flex justify-between items-center border-t border-slate-100">
        <button onClick={onBack} className="text-sm font-medium text-slate-600 hover:text-slate-800">
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!data.preferredDate || !data.preferredTimeSlot}
          className={`px-6 py-2.5 font-semibold rounded-lg text-white transition-colors ${
            data.preferredDate && data.preferredTimeSlot
              ? 'bg-blue-600 hover:bg-blue-700'
              : 'bg-slate-300 cursor-not-allowed'
          }`}
        >
          Review Estimate & Checkout →
        </button>
      </div>
    </div>
  );
}
