'use client';

import React, { useState } from 'react';
import { LocationStep } from '../components/Step1Location';
import { Step2Measurements } from '../components/Step2Measurements';
import { Step3ScopePaint } from '../components/Step3ScopePaint';
import { Step4PhotoUpload } from '../components/Step4PhotoUpload';
import { Step5Scheduling } from '../components/Step5Scheduling';
import { Step6Checkout } from '../components/Step6Checkout';

export default function BookingWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    isServiceableArea: true,
    // Step 2
    lengthFt: 0,
    widthFt: 0,
    heightFt: 8,
    calculatedSqFt: 0,
    surfaces: [] as string[],
    prepNeeds: [] as string[],
    // Step 3
    primaryScope: 'Interior Painting',
    finishTier: 'Standard',
    paintBrand: 'Sherwin-Williams',
    customColorCode: '',
    localStoreDetails: '',
    // Step 4
    photos: [] as any[],
    // Step 5
    scheduledDate: '',
    timeSlot: '',
    accessCode: '',
    parkingNotes: '',
  });

  const updateFormData = (fields: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Handyman Painting L.L.C.
          </h1>
          <p className="text-slate-600">
            Instant Touchless Estimating & Online Booking System
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-500 overflow-x-auto space-x-2">
          <span className={currentStep === 1 ? 'text-blue-600 font-bold' : ''}>1. Contact</span>
          <span>→</span>
          <span className={currentStep === 2 ? 'text-blue-600 font-bold' : ''}>2. Area</span>
          <span>→</span>
          <span className={currentStep === 3 ? 'text-blue-600 font-bold' : ''}>3. Scope</span>
          <span>→</span>
          <span className={currentStep === 4 ? 'text-blue-600 font-bold' : ''}>4. Photos</span>
          <span>→</span>
          <span className={currentStep === 5 ? 'text-blue-600 font-bold' : ''}>5. Schedule</span>
          <span>→</span>
          <span className={currentStep === 6 ? 'text-blue-600 font-bold' : ''}>6. Pay</span>
        </div>

        {/* Step Renderer */}
        {currentStep === 1 && (
          <LocationStep
            data={formData}
            updateData={updateFormData}
            onNext={() => setCurrentStep(2)}
          />
        )}

        {currentStep === 2 && (
          <Step2Measurements
            data={formData}
            updateData={updateFormData}
            onNext={() => setCurrentStep(3)}
            onBack={() => setCurrentStep(1)}
          />
        )}

        {currentStep === 3 && (
          <Step3ScopePaint
            data={formData}
            updateData={updateFormData}
            onNext={() => setCurrentStep(4)}
            onBack={() => setCurrentStep(2)}
          />
        )}

        {currentStep === 4 && (
          <Step4PhotoUpload
            data={formData}
            updateData={updateFormData}
            onNext={() => setCurrentStep(5)}
            onBack={() => setCurrentStep(3)}
          />
        )}

        {currentStep === 5 && (
          <Step5Scheduling
            data={formData}
            updateData={updateFormData}
            onNext={() => setCurrentStep(6)}
            onBack={() => setCurrentStep(4)}
          />
        )}

        {currentStep === 6 && (
          <Step6Checkout
            data={formData}
            onBack={() => setCurrentStep(5)}
          />
        )}
      </div>
    </main>
  );
}
