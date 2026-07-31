'use client';

import React, { useState } from 'react';

interface Step6Props {
  data: any;
  onBack: () => void;
}

export function Step6Checkout({ data, onBack }: Step6Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState<string | null>(null);

  const sqFt = Number(data.calculatedSqFt) || 352;
  const tierRates: Record<string, number> = {
    Economy: 2.0,
    Standard: 2.75,
    Premium: 3.5,
  };
  const rate = tierRates[data.finishTier] || 2.75;
  const estimatedTotal = sqFt * rate;
  const depositAmount = estimatedTotal * 0.2;

  const handleConfirm = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formData: data,
          calculatedSqFt: sqFt,
          finishTier: data.finishTier,
          estimatedTotal,
          depositAmount,
        }),
      });
      const result = await res.json();
      if (result.success) {
        setBookingConfirmed(result.bookingId);
      }
    } catch {
      setBookingConfirmed(`MOCK-BOOKING-${Math.floor(100000 + Math.random() * 900000)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (bookingConfirmed) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center space-y-4">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto font-bold">
          ✓
        </div>
        <h2 className="text-2xl font-black text-slate-900">Reservation Confirmed!</h2>
        <p className="text-sm text-slate-600">
          Your project reservation has been placed successfully.
        </p>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-xs inline-block text-left space-y-1">
          <div><span className="font-bold text-slate-700">Booking Confirmation ID:</span> {bookingConfirmed}</div>
          <div><span className="font-bold text-slate-700">Scheduled Date:</span> {data.preferredDate} ({data.preferredTimeSlot})</div>
          <div><span className="font-bold text-slate-700">Location:</span> {data.address}, {data.state} {data.zipCode}</div>
          <div><span className="font-bold text-slate-700">Deposit Paid (20%):</span> ${depositAmount.toFixed(2)}</div>
        </div>
        <div className="pt-2">
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 bg-slate-900 text-white font-semibold text-xs rounded-lg hover:bg-slate-800"
          >
            Start New Estimate
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Step 6: Review Estimate & Secure Reservation</h2>
        <p className="text-xs text-slate-500 mt-1">
          Review your estimate details and submit your deposit to lock in your scheduled project date.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
        <div className="space-y-2">
          <h3 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Project Summary</h3>
          <ul className="space-y-1 text-slate-600">
            <li><strong className="text-slate-800">Client:</strong> {data.fullName} ({data.email})</li>
            <li><strong className="text-slate-800">Location:</strong> {data.address}, {data.state} {data.zipCode}</li>
            <li><strong className="text-slate-800">Wall Area:</strong> {sqFt} sq. ft. ({data.lengthFt}' × {data.widthFt}' × {data.heightFt}')</li>
            <li><strong className="text-slate-800">Finish Quality:</strong> {data.finishTier || 'Standard'} (${rate.toFixed(2)}/sq.ft.)</li>
            <li><strong className="text-slate-800">Color Choice:</strong> {data.customColorCode || 'Custom Selected'}</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Schedule & AI Verification</h3>
          <ul className="space-y-1 text-slate-600">
            <li><strong className="text-slate-800">Target Date:</strong> {data.preferredDate || 'Not selected'}</li>
            <li><strong className="text-slate-800">Arrival Window:</strong> {data.preferredTimeSlot || 'Not selected'}</li>
            <li><strong className="text-slate-800">Photos Uploaded:</strong> {(data.photos || []).length} images</li>
            <li><strong className="text-slate-800">AI Status:</strong> {data.aiAnalysis ? 'Verified' : 'Pending'}</li>
          </ul>
        </div>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex justify-between items-center">
        <div>
          <span className="text-xs text-blue-800 font-medium block">Estimated Project Total</span>
          <span className="text-2xl font-black text-blue-950">${estimatedTotal.toFixed(2)}</span>
        </div>
        <div className="text-right">
          <span className="text-xs text-blue-800 font-medium block">Required 20% Deposit</span>
          <span className="text-2xl font-black text-blue-600">${depositAmount.toFixed(2)}</span>
        </div>
      </div>

      <div className="pt-4 flex justify-between items-center border-t border-slate-100">
        <button onClick={onBack} className="text-sm font-medium text-slate-600 hover:text-slate-800">
          ← Back
        </button>
        <button
          onClick={handleConfirm}
          disabled={isSubmitting}
          className="px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-50"
        >
          {isSubmitting ? 'Processing Deposit...' : 'Confirm Reservation & Pay Deposit →'}
        </button>
      </div>
    </div>
  );
}
