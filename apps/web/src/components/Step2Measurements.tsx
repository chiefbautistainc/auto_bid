'use client';

import React from 'react';

interface Step2Props {
  data: any;
  updateData: (fields: Partial<any>) => void;
  onNext: () => void;
  onBack: () => void;
}

const SURFACES = ['Walls', 'Ceilings', 'Trim & Baseboards', 'Doors & Frames', 'Cabinets'];
const PREP_OPTIONS = [
  'Minor Patching / Spackle',
  'Sanding Needed',
  'Water Damage / Stain Blocking',
  'Wallpaper Removal',
  'Peeling Paint Scraping',
];

export function Step2Measurements({ data, updateData, onNext, onBack }: Step2Props) {
  const length = Number(data.lengthFt) || 0;
  const width = Number(data.widthFt) || 0;
  const height = Number(data.heightFt) || 8;

  const calculatedSqFt = Math.round(2 * (length + width) * height);

  const handleDimensionChange = (field: string, val: number) => {
    const updated = { ...data, [field]: val };
    const l = field === 'lengthFt' ? val : Number(updated.lengthFt) || 0;
    const w = field === 'widthFt' ? val : Number(updated.widthFt) || 0;
    const h = field === 'heightFt' ? val : Number(updated.heightFt) || 8;
    const newSqFt = Math.round(2 * (l + w) * h);

    updateData({
      [field]: val,
      calculatedSqFt: newSqFt,
    });
  };

  const toggleArrayItem = (field: string, item: string) => {
    const current = data[field] || [];
    const updated = current.includes(item)
      ? current.filter((i: string) => i !== item)
      : [...current, item];
    updateData({ [field]: updated });
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Step 2: Interactive Room Dimensions & Prep</h2>
        <p className="text-xs text-slate-500 mt-1">
          Adjust the dimensions below to see a real-time visual diagram and calculated surface area.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Room Dimensions (Feet)</h3>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Length (ft)</label>
              <input
                type="number"
                min="1"
                className="w-full rounded-md border border-slate-300 p-2 text-sm font-semibold focus:ring-2 focus:ring-blue-500 bg-white"
                value={data.lengthFt || ''}
                onChange={(e) => handleDimensionChange('lengthFt', Number(e.target.value))}
                placeholder="12"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Width (ft)</label>
              <input
                type="number"
                min="1"
                className="w-full rounded-md border border-slate-300 p-2 text-sm font-semibold focus:ring-2 focus:ring-blue-500 bg-white"
                value={data.widthFt || ''}
                onChange={(e) => handleDimensionChange('widthFt', Number(e.target.value))}
                placeholder="10"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Height (ft)</label>
              <input
                type="number"
                min="6"
                max="25"
                className="w-full rounded-md border border-slate-300 p-2 text-sm font-semibold focus:ring-2 focus:ring-blue-500 bg-white"
                value={data.heightFt || 8}
                onChange={(e) => handleDimensionChange('heightFt', Number(e.target.value))}
              />
            </div>
          </div>

          <div className="p-3 bg-blue-600 text-white rounded-lg flex justify-between items-center shadow-inner">
            <span className="text-xs font-semibold">Total Wall Surface Area:</span>
            <span className="text-lg font-black">{calculatedSqFt} sq. ft.</span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center p-4 bg-white rounded-lg border border-slate-200 shadow-inner h-48 relative overflow-hidden">
          <span className="text-[10px] font-bold text-slate-400 absolute top-2 left-2 uppercase">2D Floorplan Scale</span>
          {length > 0 && width > 0 ? (
            <div className="flex flex-col items-center justify-center space-y-1">
              <div
                style={{
                  width: `${Math.min(180, Math.max(60, length * 8))}px`,
                  height: `${Math.min(100, Math.max(40, width * 6))}px`,
                }}
                className="border-2 border-dashed border-blue-600 bg-blue-50/50 rounded flex items-center justify-center transition-all duration-300 relative"
              >
                <span className="text-xs font-bold text-blue-900">{length}' × {width}'</span>
                <span className="text-[9px] text-blue-600 absolute -bottom-4">{height}' Wall Height</span>
              </div>
            </div>
          ) : (
            <span className="text-xs text-slate-400">Enter Length & Width to generate room wireframe</span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Surfaces to Paint</label>
        <div className="flex flex-wrap gap-2">
          {SURFACES.map((surface) => {
            const selected = (data.surfaces || []).includes(surface);
            return (
              <button
                key={surface}
                type="button"
                onClick={() => toggleArrayItem('surfaces', surface)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {selected ? '✓ ' : '+ '}{surface}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Known Surface Conditions / Prep</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PREP_OPTIONS.map((prep) => {
            const selected = (data.prepNeeds || []).includes(prep);
            return (
              <button
                key={prep}
                type="button"
                onClick={() => toggleArrayItem('prepNeeds', prep)}
                className={`p-2.5 rounded-lg text-xs font-medium text-left border transition-colors ${
                  selected
                    ? 'border-blue-600 bg-blue-50 text-blue-900 font-semibold'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {selected ? '☑ ' : '☐ '}{prep}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-4 flex justify-between items-center border-t border-slate-100">
        <button onClick={onBack} className="text-sm font-medium text-slate-600 hover:text-slate-800">
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!length || !width}
          className={`px-6 py-2.5 font-semibold rounded-lg text-white transition-colors ${
            length && width ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-300 cursor-not-allowed'
          }`}
        >
          Continue to Paint & Finishes →
        </button>
      </div>
    </div>
  );
}
