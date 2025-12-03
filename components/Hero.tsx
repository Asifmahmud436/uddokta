import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Button } from './Button';
import logo from '@/assets/project-photo1.jpg'

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="text-center lg:text-left mb-12 lg:mb-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Now Available in Bangladesh (বাংলাদেশে এভেইলেবল)
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-4">
              Build Your Dream <br/>
              <span className="text-primary-600">Website for Free.</span>
            </h1>
            <h2 className="text-xl sm:text-2xl text-slate-700 font-bold mb-6">
              আপনার স্বপ্নের ওয়েবসাইট বা অনলাইন দোকান তৈরি করুন - বিনামূল্যে।
            </h2>
            
            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Perfect for Shops, Doctors, Lawyers, Freelancers, or anyone. We handle the design and hosting. <br className="hidden lg:block" />
              <span className="text-slate-800">দোকান, পোর্টফোলিও বা যেকোনো পার্সোনাল ওয়েবসাইট - আমরা বানিয়ে দেব।</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button onClick={onCtaClick} className="shadow-blue-200 shadow-xl py-4 text-lg">
                Start Building for Free
              </Button>
              <div className="flex items-center justify-center gap-2 text-slate-500 text-sm font-medium px-4">
                <CheckCircle className="w-4 h-4 text-brandGreen-500" /> 
                <span>No Technical Skills or Money Needed <br/> <span className="text-slate-400">টেকনিক্যাল নলেজ বা টাকা লাগবে না</span></span>
              </div>
            </div>
          </div>

          {/* Visual Content */}
          <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
            <div className="relative rounded-2xl bg-slate-100 p-2 sm:p-4 shadow-2xl ring-1 ring-slate-900/10">
              <div className="aspect-[3/2] overflow-hidden rounded-xl bg-white relative">
                 <img 
                   src={logo} 
                   alt="Website Interface Preview" 
                   className="object-cover w-full h-full"
                 />
                 {/* Floating Badges for aesthetics */}
                 <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg border border-slate-100 hidden sm:block">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <span className="text-green-600 font-bold">✓</span>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Status</p>
                            <p className="font-bold text-slate-900">Website Live!</p>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};