import React from 'react';
import { Check, X, ArrowRight } from 'lucide-react';
import { Button } from './Button';

interface PricingProps {
  onCtaClick: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onCtaClick }) => {
  return (
    <section className="py-24 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-xl text-slate-600">Start for free. Upgrade only when you grow.</p>
        </div>

        <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-2">
          {/* Free Plan */}
          <div className="relative flex flex-col p-8 bg-white border-2 border-primary-100 rounded-2xl shadow-sm hover:border-primary-300 transition-colors">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-slate-900">Starter Plan</h3>
              <p className="mt-2 text-slate-500">Perfect for new businesses (নতুনদের জন্য সেরা)</p>
              <div className="mt-4 flex items-baseline text-slate-900">
                <span className="text-5xl font-extrabold tracking-tight">Free</span>
                <span className="ml-2 text-xl font-semibold text-slate-500">/forever (আজীবন ফ্রি)</span>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-600">
                <Check className="w-5 h-5 text-green-500 mr-3" />
                Up to Infinite Products 
              </li>
              <li className="flex items-center text-slate-600">
                <Check className="w-5 h-5 text-green-500 mr-3" />
                Custom Design (নিজস্ব ডিজাইন)
              </li>
              <li className="flex items-center text-slate-600">
                <Check className="w-5 h-5 text-green-500 mr-3" />
                Order Management System
              </li>
              <li className="flex items-center text-slate-400">
                <X className="w-5 h-5 mr-3" />
                Subdomain (ফ্রি সাবডোমেইন)
              </li>
              <li className="flex items-center text-slate-400">
                <X className="w-5 h-5 mr-3" />
                Priority Support (স্পেশাল সাপোর্ট)
              </li>
            </ul>

            <Button onClick={onCtaClick} fullWidth>
              Start for Free
            </Button>
          </div>

          {/* Paid Plan */}
          <div className="relative flex flex-col p-8 bg-slate-900 text-white rounded-2xl shadow-xl transform lg:-translate-y-4">
            <div className="absolute top-0 right-0 -mt-4 mr-4 px-3 py-1 bg-gradient-to-r from-primary-500 to-blue-500 text-xs font-bold uppercase tracking-wide text-white rounded-full shadow-lg">
              Most Popular (জনপ্রিয়)
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold">Pro Plan</h3>
              <p className="mt-2 text-slate-400">For professional sellers (প্রফেশনালদের জন্য)</p>
              <div className="mt-4">
                <span className="text-4xl font-extrabold tracking-tight">Custom Price</span>
                <p className="text-lg font-semibold text-slate-400 mt-1">Talk to us for details (বিস্তারিত জানতে যোগাযোগ করুন)</p>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-300">
                <Check className="w-5 h-5 text-primary-400 mr-3" />
                Unlimited Products (আনলিমিটেড প্রোডাক্ট)
              </li>
              <li className="flex items-center text-white font-bold bg-white/10 p-2 rounded-lg -ml-2">
                <Check className="w-5 h-5 text-primary-400 mr-3" />
                Custom Domain (নিজস্ব ডোমেইন)
              </li>
              <li className="flex items-center text-slate-300">
                <Check className="w-5 h-5 text-primary-400 mr-3" />
                Order Management System
              </li>
              <li className="flex items-center text-slate-300">
                <Check className="w-5 h-5 text-primary-400 mr-3" />
                24/7 Priority Phone Support (২৪/৭ সাপোর্ট)
              </li>
              <li className="flex items-center text-slate-300">
                <Check className="w-5 h-5 text-primary-400 mr-3" />
                Remove "Powered by" branding
              </li>
            </ul>

            <button 
              onClick={onCtaClick}
              className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-semibold rounded-lg text-slate-900 bg-white hover:bg-slate-50 transition-colors"
            >
              Contact Sales <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};