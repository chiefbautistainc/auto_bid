'use client';

import React from 'react';

interface Step3Props {
  data: any;
  updateData: (fields: Partial<any>) => void;
  onNext: () => void;
  onBack: () => void;
}

const COLOR_SWATCHES = [
  { name: 'Alabaster', hex: '#f0ede4', code: 'SW 7008', brand: 'Sherwin-Williams' },
  { name: 'Agreeable Gray', hex: '#d1cbc1', code: 'SW 7029', brand: 'Sherwin-Williams' },
  { name: 'Naval', hex: '#2f3d4c', code: 'SW 6244', brand: 'Sherwin-Williams' },
  { name: 'Chantilly Lace', hex: '#f5f6f1', code: 'OC-65', brand: 'Benjamin Moore' },
  { name: 'Hale Navy', hex: '#37424a', code: 'HC-154', brand: 'Benjamin Moore' },
  { name: 'Tricorn Black', hex: '#2c2c2c', code: 'SW 6258', brand: 'Sherwin-Williams' },
];

const FINISH_TIERS = [
  { name: 'Economy', desc: 'Standard contractor-grade paint. Ideal for rentals or quick touch-ups.', rate: '$2.00/sq.ft.' },
  { name: 'Standard', desc: 'Premium scrubbable acrylic. Great balance of durability & coverage.', rate: '$2.75/sq.ft.' },
  { name: 'Premium', desc: 'Top-tier zero-VOC formula with maximum washability & color richness.', rate: '$3.50/sq.ft.' },
];

export function Step3ScopePaint({ data, updateData, onNext, onBack }: Step3Props) {
  const selectSwatch = (swatch: typeof COLOR_SWATCHES[0]) => {
    updateData({
      paintBrand: swatch.brand,
      customColorCode: `${swatch.name} (${swatch.code})`,
    });
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Step 3: Finish Quality & Color Palette</h2>
        <p className="text-xs text-slate-500 mt-1">
          Select your desired finish quality tier and pick from popular regional trending paint colors.
        </p>
      </div>

      <div className="space-y-3">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Finish Quality Tier</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {FINISH_TIERS.map((tier) => {
            const isSelected = data.finishTier === tier.name;
            return (
              <div
                key={tier.name}
                onClick={() => updateData({ finishTier: tier.name })}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500 shadow-sm'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-bold text-slate-900">{tier.name}</span>
                  <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">{tier.rate}</span>
                </div>
                <p className="text-xs text-slate-500">{tier.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Popular Regional Color Swatches</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {COLOR_SWATCHES.map((swatch) => {
            const isSelected = data.customColorCode?.includes(swatch.code);
            return (
              <div
                key={swatch.code}
                onClick={() => selectSwatch(swatch)}
                className={`flex items-center space-x-3 p-2.5 rounded-lg border cursor-pointer transition-all ${
                  isSelected
                    ? 'border-blue-600 ring-2 ring-blue-500 bg-blue-50/30'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div
                  className="w-8 h-8 rounded-full border border-slate-300 shadow-inner flex-shrink-0"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="overflow-hidden">
                  <div className="text-xs font-bold text-slate-800 truncate">{swatch.name}</div>
                  <div className="text-[10px] text-slate-400">{swatch.code}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Color Name / Paint Code</label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 p-2 text-sm"
            placeholder="e.g., SW 7008 Alabaster"
            value={data.customColorCode || ''}
            onChange={(e) => updateData({ customColorCode: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Local Hardware Store Details (Optional)</label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 p-2 text-sm"
            placeholder="e.g., Home Depot Minneapolis or Sherwin-Williams Sioux Falls"
            value={data.localStoreDetails || ''}
            onChange={(e) => updateData({ localStoreDetails: e.target.value })}
          />
        </div>
      </div>

      <div className="pt-4 flex justify-between items-center border-t border-slate-100">
        <button onClick={onBack} className="text-sm font-medium text-slate-600 hover:text-slate-800">
          ← Back
        </button>
        <button
          onClick={onNext}
          className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Continue to Photo Upload & AI Scan →
        </button>
      </div>
    </div>
  );
}
