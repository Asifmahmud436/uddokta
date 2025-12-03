import React from 'react';
import { Button } from './Button';
import { MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onCtaClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onCtaClick }) => {
  return (
    <footer className="bg-white border-t border-slate-200">
      {/* Final CTA Strip */}
      <div className="bg-primary-50 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Ready to launch your online presence?</h2>
          <h3 className="text-2xl font-bold text-primary-600 mb-6">আপনার ওয়েবসাইট তৈরি করতে প্রস্তুত?</h3>
          <p className="text-slate-600 mb-8 text-lg">Join hundreds of other professionals and entrepreneurs today.</p>
          <Button onClick={onCtaClick} className="text-lg px-10 py-4 shadow-xl">
            Start for Free Today
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div>
            <span className="text-xl font-bold text-slate-900">উদ্যোক্তা</span>
            <p className="mt-4 text-slate-500 text-sm">
              Empowering everyone in Bangladesh with simple, powerful website tools.
              <br/>
              <span className="mt-2 block opacity-80">(বাংলাদেশের সবার জন্য সহজ ওয়েবসাইট সমাধান)</span>
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase mb-4">Contact (যোগাযোগ)</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-slate-500 text-sm">
                <MapPin className="w-4 h-4 mr-2" />
                House 276/A, Road 5, Khilgaon, Dhaka
              </li>
              <li className="flex items-center text-slate-500 text-sm">
                <Phone className="w-4 h-4 mr-2" />
                +880 1317482129
              </li>
              <li className="flex items-center text-slate-500 text-sm">
                <Mail className="w-4 h-4 mr-2" />
                safaandsafa4@gmail.com
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary-600">Privacy Policy (গোপনীয়তা নীতি)</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary-600">Terms of Service (শর্তাবলী)</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-8 text-center text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} EasyShop BD. All rights reserved.
        </div>
      </div>
    </footer>
  );
};