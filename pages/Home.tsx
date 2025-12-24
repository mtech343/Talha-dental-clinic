
import React from 'react';
import { ArrowRight, Star, Quote, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { 
  CLINIC_INFO, 
  SERVICES_DATA, 
  WHY_CHOOSE_US, 
  TESTIMONIALS 
} from '../constants';
import { handleWhatsAppRedirect } from '../utils';
import AppointmentForm from '../components/AppointmentForm';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-gradient-to-br from-white to-cyan-50/50">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-cyan-600/5 -skew-x-12 transform origin-top pointer-events-none hidden lg:block"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="animate-fade-in space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold uppercase tracking-wider">
              <Star size={14} />
              Trusted Professional Dental Care
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1]">
              Healthy Smiles, <br /> 
              <span className="text-cyan-600">Exceptional Care.</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
              Dr. Talha Dental Clinic provides modern dentistry with a gentle touch. Experience personalized dental solutions in the heart of Jhelum.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/contact"
                className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-4 px-8 rounded-full shadow-xl shadow-cyan-200 transition-all flex items-center gap-2 group"
              >
                Book Appointment
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button 
                onClick={() => handleWhatsAppRedirect(CLINIC_INFO.whatsapp, "Hello Dr. Talha! I would like to inquire about your services.")}
                className="bg-white border-2 border-slate-200 hover:border-cyan-600 hover:text-cyan-600 text-slate-700 font-bold py-4 px-8 rounded-full transition-all"
              >
                WhatsApp Now
              </button>
            </div>
          </div>
          
          <div className="relative animate-slide-up">
             <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
               <img 
                 src="https://picsum.photos/seed/dental/800/1000" 
                 alt="Professional Dental Clinic" 
                 className="w-full h-auto object-cover"
               />
             </div>
             <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 border border-slate-100 hidden sm:block">
               <div className="flex items-center gap-4">
                 <div className="p-3 bg-cyan-100 rounded-full text-cyan-600">
                    <CheckCircle2 size={32} />
                 </div>
                 <div>
                   <p className="text-2xl font-bold text-slate-800">100%</p>
                   <p className="text-sm text-slate-500 font-medium">Hygiene Protocols</p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">Comprehensive Dental Services</h2>
            <p className="text-slate-600">From preventive care to advanced restorative treatments, we cover all your dental needs under one roof.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service) => {
              const Icon = (LucideIcons as any)[service.icon];
              return (
                <div key={service.id} className="group p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300">
                  <div className="w-14 h-14 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-600 group-hover:text-white transition-all">
                    {Icon && <Icon size={28} />}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link to="/services" className="inline-flex items-center gap-2 text-cyan-600 font-bold text-sm hover:gap-3 transition-all">
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
               <img 
                 src="https://picsum.photos/seed/clinic/600/800" 
                 alt="Our Clinic" 
                 className="w-full h-full object-cover"
               />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cyan-200/20 rounded-full -z-0 blur-3xl"></div>
          </div>

          <div className="space-y-10">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Why Choose Us?</h2>
              <p className="text-slate-600">We blend medical expertise with a compassionate approach to ensure your visit is as comfortable as it is effective.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="mb-4">{item.icon}</div>
                  <h4 className="text-lg font-bold text-slate-800">{item.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">What Our Patients Say</h2>
            <div className="flex justify-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="p-8 rounded-2xl bg-white border border-slate-100 shadow-lg hover:-translate-y-2 transition-transform duration-300">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900">{t.name}</span>
                    <span className="text-xs text-slate-400">{t.date}</span>
                  </div>
                  <Quote className="text-cyan-100" size={32} />
                </div>
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 text-sm italic leading-relaxed">"{t.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-600 to-cyan-800 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">Ready to transform your smile?</h2>
            <p className="text-cyan-100 text-lg leading-relaxed max-w-lg">
              Book your appointment today and experience professional dental care like never before. We're ready to welcome you!
            </p>
            <div className="flex flex-col gap-4 text-cyan-50">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                   <LucideIcons.Phone size={20} />
                 </div>
                 <span className="text-xl font-semibold">{CLINIC_INFO.phone}</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                   <LucideIcons.Clock size={20} />
                 </div>
                 <span className="text-lg">Mon - Sat: 10:00 AM - 08:00 PM</span>
               </div>
            </div>
          </div>
          
          <div className="animate-slide-up">
            <AppointmentForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
