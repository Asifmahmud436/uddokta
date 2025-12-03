import React from 'react';

export const TrustSection: React.FC = () => {
  return (
    <div className="bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
          Trusted by 100+ Businesses & Professionals (সারা দেশে ১০০+ উদ্যোক্তা ও পেশাজীবীর আস্থা)
        </p>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-4 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex justify-center text-center">
            <span className="text-lg font-bold text-slate-700 italic font-serif">Dhakaiya Foods</span>
          </div>
          <div className="flex justify-center text-center">
             <span className="text-lg font-bold text-slate-700">TechDreamBD</span>
          </div>
          <div className="flex justify-center text-center">
             <span className="text-lg font-bold text-slate-700 font-mono">Bismillah Foundation</span>
          </div>
          <div className="flex justify-center text-center">
             <span className="text-lg font-bold text-slate-700">Freelancer Forum</span>
          </div>
        </div>
      </div>
    </div>
  );
};