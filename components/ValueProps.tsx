import React from 'react';
import { ShieldCheck, Hammer, Server } from 'lucide-react';

export const ValueProps: React.FC = () => {
  const values = [
    {
      icon: <ShieldCheck className="h-8 w-8 text-white" />,
      title: "Zero Upfront Cost",
      subTitle: "(শুরুতে কোনো খরচ নেই)",
      description: "Starting a website shouldn't be expensive. Get your site online today without paying a single Taka in development fees. (ওয়েবসাইট তৈরি করা এখন ঝুঁকিমুক্ত। কোনো টাকা খরচ না করেই আজই আপনার সাইট চালু করুন।)"
    },
    {
      icon: <Hammer className="h-8 w-8 text-white" />,
      title: "We Build It For You",
      subTitle: "(আমরাই বানিয়ে দেব)",
      description: "Don't know how to code? No problem. Just send us your details/photos. We handle all the technical setup. (কোডিং জানেন না? সমস্যা নেই। তথ্য আর ছবি পাঠান, বাকি সব আমরাই সেটআপ করে দেব।)"
    },
    {
      icon: <Server className="h-8 w-8 text-white" />,
      title: "Worry-Free Hosting",
      subTitle: "(সার্ভার নিয়ে চিন্তা নেই)",
      description: "Forget about servers, domain renewal headaches, or site crashes. We keep your site running 24/7. (সার্ভার বা ডোমেইন নিয়ে চিন্তা করতে হবে না। আপনার ওয়েবসাইট লাইভ থাকবে ২৪/৭।)"
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Why Choose Us?
          </h2>
          <p className="mt-4 text-xl text-slate-600 font-medium">
            We made it simple so you can focus on your work. <br/>
            <span className="text-slate-500 text-lg">আপনার ডিজিটাল পরিচিতি তৈরি হবে এখন সহজেই।</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {values.map((value, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-primary-600 shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{value.title}</h3>
              <p className="text-sm font-semibold text-primary-600 mb-3">{value.subTitle}</p>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};