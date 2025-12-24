
import React from 'react';
import * as LucideIcons from 'lucide-react';
import { SERVICES_DATA, CLINIC_INFO } from '../constants';
import { handleWhatsAppRedirect } from '../utils';

const Services: React.FC = () => {
  return (
    <div className="pt-24">
      <section className="bg-cyan-600 py-20 text-white text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Dental Services</h1>
          <p className="text-cyan-100 text-lg max-w-2xl mx-auto">
            Professional treatments designed to restore health, function, and aesthetics to your smile.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {SERVICES_DATA.map((service) => {
              const Icon = (LucideIcons as any)[service.icon];
              return (
                <div key={service.id} className="group flex flex-col items-start p-8 rounded-2xl border border-slate-100 hover:border-cyan-200 hover:shadow-xl transition-all">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 text-cyan-600 flex items-center justify-center mb-6 group-hover:bg-cyan-600 group-hover:text-white transition-all">
                    {Icon && <Icon size={32} />}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {service.description} We use high-precision tools and top-quality materials to ensure your results are both durable and beautiful.
                  </p>
                  <ul className="space-y-2 mb-8 text-sm text-slate-500">
                    <li className="flex items-center gap-2">
                      <LucideIcons.CheckCircle2 size={16} className="text-cyan-500" /> Professional Consultation
                    </li>
                    <li className="flex items-center gap-2">
                      <LucideIcons.CheckCircle2 size={16} className="text-cyan-500" /> Pain-Free Technology
                    </li>
                    <li className="flex items-center gap-2">
                      <LucideIcons.CheckCircle2 size={16} className="text-cyan-500" /> Quick Recovery
                    </li>
                  </ul>
                  <button 
                    onClick={() => handleWhatsAppRedirect(CLINIC_INFO.whatsapp, `I'm interested in learning more about ${service.title}.`)}
                    className="mt-auto w-full py-3 bg-slate-50 group-hover:bg-cyan-600 group-hover:text-white text-slate-800 font-bold rounded-xl transition-all text-center"
                  >
                    Inquire via WhatsApp
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Don't see what you're looking for?</h2>
            <p className="text-slate-600 mb-8 text-lg">
              Contact us to discuss your specific dental needs. We offer a wide range of specialized procedures not listed above.
            </p>
            <button 
              onClick={() => handleWhatsAppRedirect(CLINIC_INFO.whatsapp, "Hello! I have a specific dental query.")}
              className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-4 px-10 rounded-full shadow-lg transition-all"
            >
              Book Appointment on WhatsApp
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
