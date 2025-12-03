import React from 'react';
import { Smartphone, LayoutGrid, BarChart3, Globe } from 'lucide-react';
import project from '@/assets/project-photo4.jpg'

export const Features: React.FC = () => {
  const features = [
    {
      icon: <Smartphone className="h-6 w-6 text-primary-600" />,
      title: "Mobile-First (মোবাইল ফ্রেন্ডলি)",
      desc: "Your site looks perfect on every phone. ভিজিটর মোবাইল থেকেই সব দেখতে পারবে।"
    },
    {
      icon: <LayoutGrid className="h-6 w-6 text-primary-600" />,
      title: "Easy Management (সহজ ম্যানেজমেন্ট)",
      desc: "Update your content directly from your dashboard. যখন খুশি তথ্য পরিবর্তন করুন।"
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary-600" />,
      title: "Analytics (ভিজিটর এনালিটিক্স)",
      desc: "See how many people visit your site daily. কতজন মানুষ আপনার সাইট দেখছে তা জানুন।"
    },
    {
      icon: <Globe className="h-6 w-6 text-primary-600" />,
      title: "Instant Sharing (শেয়ার করুন সহজেই)",
      desc: "Share your website link easily on Facebook & WhatsApp. ফেসবুক মার্কেটিং হবে আরো সহজে।"
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Everything you need to showcase your work online.
            </h2>
            <h3 className="text-xl font-bold text-slate-700 mb-4">
              আপনার কাজ বা ব্যাবসা সবার কাছে তুলে ধরুন।
            </h3>
            <p className="text-xl text-primary-600 font-bold mb-6">
              ওয়েবসাইট হবে এখন সবার জন্য।
            </p>
            <p className="text-lg text-slate-600 mb-10">
              Stop using messy documents or just social media pages. Our system organizes your portfolio, services, or products in one professional place.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <div key={i} className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                      {f.icon}
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-slate-900">{f.title}</h4>
                    <p className="mt-1 text-slate-600 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-12 lg:mt-0 relative">
             <div className="absolute inset-0 bg-primary-100 rounded-3xl transform rotate-3"></div>
             <img 
               src={project}
               alt="Dashboard Features" 
               className="relative rounded-3xl shadow-2xl mx-auto w-full"
             />
          </div>
        </div>
      </div>
    </section>
  );
};