
import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { handleWhatsAppRedirect } from '../utils';
import { CLINIC_INFO } from '../constants';

const AppointmentForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waMessage = `Appointment Inquiry:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nMessage: ${formData.message}`;
    handleWhatsAppRedirect(CLINIC_INFO.whatsapp, waMessage);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-6">
      <div className="space-y-1">
        <label htmlFor="name" className="text-sm font-semibold text-slate-700">Full Name</label>
        <input
          required
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="phone" className="text-sm font-semibold text-slate-700">Phone Number</label>
        <input
          required
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="03XX XXXXXXX"
          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="message" className="text-sm font-semibold text-slate-700">Message (Optional)</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="How can we help you?"
          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all resize-none"
        ></textarea>
      </div>
      <button
        type="submit"
        className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg shadow-cyan-200 flex items-center justify-center gap-3 group transition-all"
      >
        <span>Send on WhatsApp</span>
        <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </button>
    </form>
  );
};

export default AppointmentForm;
