
import React from 'react';
import { ShieldCheck, Users, Heart, Award } from 'lucide-react';
import { CLINIC_INFO } from '../constants';
import { handleWhatsAppRedirect } from '../utils';

const About: React.FC = () => {
  return (
    <div className="pt-24">
      {/* Header Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">About Our Clinic</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Dedicated to delivering high-standard dental care in a friendly and modern environment.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 leading-tight">Your Trusted Dental Partner in Jhelum</h2>
            <p className="text-slate-600 leading-relaxed">
              Dr. Talha Dental Clinic was founded on the principles of integrity, excellence, and patient-centered care. We believe that everyone deserves a healthy, beautiful smile, and we use our expertise to make that a reality for every patient who walks through our doors.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Our team stays at the forefront of dental advancements through continuous education and by investing in the latest medical technology. We prioritize your comfort and safety, ensuring that every procedure—from routine cleanings to complex surgeries—is performed with precision and care.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-4 bg-cyan-50 rounded-xl">
                 <p className="text-2xl font-bold text-cyan-600">500+</p>
                 <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Happy Patients</p>
              </div>
              <div className="p-4 bg-cyan-50 rounded-xl">
                 <p className="text-2xl font-bold text-cyan-600">10+</p>
                 <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Years Exp</p>
              </div>
            </div>
            <div className="pt-6">
              <button 
                onClick={() => handleWhatsAppRedirect(CLINIC_INFO.whatsapp, "Hello! I would like to learn more about the clinic.")}
                className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all"
              >
                Contact on WhatsApp
              </button>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl aspect-video lg:aspect-square">
            <img 
              src="https://picsum.photos/seed/doctor/800/800" 
              alt="Dr. Talha and Clinic" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Integrity</h3>
              <p className="text-sm text-slate-600">We provide honest diagnoses and transparent treatment plans.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Compassion</h3>
              <p className="text-sm text-slate-600">We understand dental anxiety and treat every patient with empathy.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Excellence</h3>
              <p className="text-sm text-slate-600">Striving for the best clinical outcomes using modern techniques.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Community</h3>
              <p className="text-sm text-slate-600">Proudly serving the families of Jhelum and surrounding areas.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
