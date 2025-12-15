import React from 'react';
import InfiniteHero from '../components/ui/InfiniteHero';
import { Testimonials } from '../components/ui/Testimonials';
import { ImageAutoSlider } from '../components/ui/ImageAutoSlider';
import { Footer } from '../components/ui/Footer';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Landing() {
  const handleNewsletterSubscribe = async (email: string): Promise<boolean> => {
    // Simulate API call
    console.log(`Subscribing ${email}...`);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // Simulate success
    return true;
  };

  return (
    <div className="bg-background font-sans text-slate-900">
      {/* Hero Section */}
      <InfiniteHero />

      {/* Stats/Trust Bar */}
      <div className="bg-[#111827] py-14 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-800/50">
              <div className="p-2">
                  <div className="text-4xl font-serif font-bold text-white mb-2">50k+</div>
                  <div className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Active Talent</div>
              </div>
              <div className="p-2">
                  <div className="text-4xl font-serif font-bold text-white mb-2">10k+</div>
                  <div className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Companies</div>
              </div>
              <div className="p-2">
                  <div className="text-4xl font-serif font-bold text-white mb-2">₹50Cr+</div>
                  <div className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Paid out</div>
              </div>
              <div className="p-2">
                  <div className="text-4xl font-serif font-bold text-white mb-2">4.8/5</div>
                  <div className="text-slate-400 text-xs font-semibold uppercase tracking-widest">User Rating</div>
              </div>
          </div>
      </div>

      {/* Why Choose FreelanceHub Section - Oyster Style */}
      <section className="py-24 bg-[#FFFBF0] relative overflow-hidden">
        {/* Abstract Background Curve */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="mb-20 max-w-3xl">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 font-serif leading-tight">
                    Navigate the Indian freelance market with peace of mind.
                </h2>
                <p className="text-xl text-slate-600 leading-relaxed font-light">
                    FreelanceHub is more than a platform—it's your strategic partner for growth. We handle the complexity of payments, verification, and matching so you can focus on the work.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Feature 1: Zero-Hassle Payments */}
                <div className="flex flex-col items-start group">
                    <div className="mb-8 w-full aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-100 relative">
                       <img 
                            src="https://images.unsplash.com/photo-1628151016004-e395631aa272?auto=format&fit=crop&q=80&w=800" 
                            alt="Zero Hassle Hand Snap" 
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4 font-serif">Zero-Hassle Payments</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3 text-slate-600">
                           <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={3} />
                           <span>Instant UPI & Netbanking transfers</span>
                        </li>
                         <li className="flex items-start gap-3 text-slate-600">
                           <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={3} />
                           <span>Automated GST compliant invoices</span>
                        </li>
                    </ul>
                </div>

                 {/* Feature 2: Verified Trust */}
                <div className="flex flex-col items-start group">
                     <div className="mb-8 w-full aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-100 relative">
                       <img 
                            src="https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&q=80&w=800" 
                            alt="Verified Trust Dice" 
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                       />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4 font-serif">Verified Trust</h3>
                     <ul className="space-y-4">
                        <li className="flex items-start gap-3 text-slate-600">
                           <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={3} />
                           <span>Aadhaar & PAN identity verification</span>
                        </li>
                         <li className="flex items-start gap-3 text-slate-600">
                           <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={3} />
                           <span>Escrow protection for every job</span>
                        </li>
                    </ul>
                </div>

                 {/* Feature 3: AI-Powered Matches */}
                <div className="flex flex-col items-start group">
                     <div className="mb-8 w-full aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-100 relative">
                       <img 
                            src="https://images.unsplash.com/photo-1625314897528-91040854d6a7?auto=format&fit=crop&q=80&w=800" 
                            alt="AI Powered Matches" 
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                       />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4 font-serif">AI-Powered Matches</h3>
                     <ul className="space-y-4">
                        <li className="flex items-start gap-3 text-slate-600">
                           <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={3} />
                           <span>Smart skill-based recommendations</span>
                        </li>
                         <li className="flex items-start gap-3 text-slate-600">
                           <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={3} />
                           <span>Predictive success scoring</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* Projects Slider */}
      <ImageAutoSlider />

      {/* Testimonials */}
      <Testimonials />

      {/* Premium CTA Section */}
      <div className="py-32 bg-[#1F2937] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 font-serif">
                Ready to transform your career?
            </h2>
            <p className="text-slate-300 text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                Join thousands of Indian professionals building their dream careers and businesses on FreelanceHub today.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/register" className="bg-white text-slate-900 font-bold py-4 px-12 rounded-full hover:bg-slate-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    Get Started for Free
                </Link>
                <Link to="/post-job" className="bg-transparent border border-slate-600 text-white font-bold py-4 px-12 rounded-full hover:bg-slate-800 hover:border-slate-500 transition-all transform hover:-translate-y-1">
                    Post a Project
                </Link>
            </div>
        </div>
      </div>
      
      <Footer onSubscribe={handleNewsletterSubscribe} />
    </div>
  );
}