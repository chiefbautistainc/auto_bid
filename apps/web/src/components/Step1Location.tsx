'use client';

import React from 'react';

interface Step1Props {
  data: any;
  updateData: (fields: Partial<any>) => void;
  onNext: () => void;
}

export function LocationStep({ data, updateData, onNext }: Step1Props) {
  const handleZipCheck = (zip: string) => {
    // Simple local validation mock for active service zips
    const activeZips = ['90210', '10001', '30301', '75001'];
    const isServiceable = activeZips.includes(zip) || zip.length === 5; 
    updateData({ zipCode: zip, isServiceableArea: isServiceable });
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-900">Step 1: Contact & Property Location</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Full Name</label>
          <input
            type="text"
            className="mt-1 block w-full rounded-md border border-slate-300 p-2 text-sm focus:ring-2 focus:ring-blue-500"
            value={data.fullName || ''}
            onChange={(e) => updateData({ fullName: e.target.value })}
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">SMS-Enabled Phone</label>
          <input
            type="tel"
            className="mt-1 block w-full rounded-md border border-slate-300 p-2 text-sm focus:ring-2 focus:ring-blue-500"
            value={data.phone || ''}
            onChange={(e) => updateData({ phone: e.target.value })}
            placeholder="(555) 000-0000"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Email Address</label>
        <input
          type="email"
          className="mt-1 block w-full rounded-md border border-slate-300 p-2 text-sm focus:ring-2 focus:ring-blue-500"
          value={data.email || ''}
          onChange={(e) => updateData({ email: e.target.value })}
          placeholder="john@example.com"
        />
      </div>

      <div className="border-t border-slate-200 pt-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Street Address</label>
          <input
            type="text"
            className="mt-1 block w-full rounded-md border border-slate-300 p-2 text-sm focus:ring-2 focus:ring-blue-500"
            value={data.address || ''}
            onChange={(e) => updateData({ address: e.target.value })}
            placeholder="123 Main St (Google Maps Autocomplete)"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">City</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border border-slate-300 p-2 text-sm"
              value={data.city || ''}
              onChange={(e) => updateData({ city: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">State</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border border-slate-300 p-2 text-sm"
              value={data.state || ''}
              onChange={(e) => updateData({ state: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Zip Code</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border border-slate-300 p-2 text-sm"
              value={data.zipCode || ''}
              onChange={(e) => handleZipCheck(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="pt-4 flex justify-end">
        <button
          onClick={onNext}
          className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Continue to Dimensions →
        </button>
      </div>
    </div>
  );
}
