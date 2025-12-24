
import React from 'react';
import { Phone, MapPin, Mail, Instagram, Facebook, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../constants';
import AppointmentForm from '../components/AppointmentForm';

const Contact: React.FC = () => {
  return (
    <div className="pt-24">
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Contact Us</h1>
          <p className="text-slate-600 max-w-xl mx-auto">
            We are here to help you with any questions you may have about your dental health. Reach out to us today.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Clinic Location</h4>
                    <p className="text-slate-600">{CLINIC_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Phone Number</h4>
                    <p className="text-slate-600">{CLINIC_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Email Address</h4>
                    <p className="text-slate-600">{CLINIC_INFO.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Working Hours</h4>
                    <p className="text-slate-600">Mon - Sat: 10:00 AM - 08:00 PM</p>
                    <p className="text-slate-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a 
                  href={CLINIC_INFO.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-slate-100 p-3 rounded-full text-slate-700 hover:bg-cyan-600 hover:text-white transition-all"
                >
                  <Instagram size={24} />
                </a>
                <a 
                  href={CLINIC_INFO.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-slate-100 p-3 rounded-full text-slate-700 hover:bg-cyan-600 hover:text-white transition-all"
                >
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </div>

          <div>
             <h2 className="text-2xl font-bold text-slate-900 mb-8">Send an Inquiry</h2>
             <AppointmentForm />
          </div>
        </div>
      </section>

      <section className="w-full h-[500px] relative">
        <iframe 
          src={CLINIC_INFO.mapEmbed}
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map Location"
          className="grayscale hover:grayscale-0 transition-all duration-500"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
