import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { ModalProps } from '../types';
import { Button } from './Button';

export const LeadModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    businessName: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      // Sending data to FormSubmit.co which forwards to safaandsafa4@gmail.com
      const response = await fetch("https://formsubmit.co/ajax/safaandsafa4@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          project_or_business_name: formData.businessName,
          _subject: "New Website Request from উদ্যোক্তা",
        })
      });

      const result = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          setIsSuccess(false);
          setFormData({ name: '', phone: '', businessName: '' });
          onClose();
        }, 3000);
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setErrorMsg("Connection error. Please check your internet.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl p-6 md:p-8 animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Sent!</h3>
            <p className="text-slate-600">We have received your details. We will contact you shortly.</p>
            <p className="text-slate-500 text-sm mt-2">(আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব)</p>
          </div>
        ) : (
          <>
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-bold text-slate-900">Get Your Free Website</h3>
              <p className="text-slate-500 mt-2 text-sm">Fill in the details below.</p>
              <p className="text-primary-600 font-medium text-sm mt-1">আপনার ফ্রি ওয়েবসাইট তৈরি করুন</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name (আপনার নাম)</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow"
                  placeholder="e.g. Rahim Ahmed"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Mobile Number (মোবাইল নাম্বার)</label>
                <input
                  type="tel"
                  id="phone"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow"
                  placeholder="e.g. 017XXXXXXXX"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div>
                <label htmlFor="business" className="block text-sm font-medium text-slate-700 mb-1">Project/Business Details (প্রজেক্ট বা ব্যাবসার নাম)</label>
                <input
                  type="text"
                  id="business"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow"
                  placeholder="Write more contact of business info"
                  value={formData.businessName}
                  onChange={e => setFormData({...formData, businessName: e.target.value})}
                />
              </div>

              {errorMsg && (
                <p className="text-red-500 text-sm text-center">{errorMsg}</p>
              )}

              <div className="pt-2">
                <Button fullWidth type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending... (পাঠানো হচ্ছে...)' : 'Request Free Website (আবেদন করুন)'}
                </Button>
                <p className="text-xs text-center text-slate-400 mt-3">
                  By clicking above, you agree to our Terms of Service.
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};