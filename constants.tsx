
import React from 'react';
import { 
  Stethoscope, 
  ShieldCheck, 
  UserRound, 
  Smile, 
  HeartPulse, 
  Sparkles, 
  Activity,
  Award
} from 'lucide-react';
import { Service, Testimonial, NavLink } from './types';

export const CLINIC_INFO = {
  name: "Dr. Talha Dental Clinic",
  phone: "03364705190",
  whatsapp: "923364705190",
  email: "info@drtalhadental.com",
  address: "Dr. Talha Dental Clinic - Jhelum, Pakistan",
  instagram: "https://www.instagram.com/dr_talha_liaquat",
  facebook: "https://www.facebook.com/p/Dr-Talha-Dental-Clinic-Jhelum-100090630822552/",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3348.2613182748323!2d73.7171393!3d32.944109499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f91041703ea8f%3A0xb9bf58afcd4e8e05!2sDr.%20Talha%20Dental%20Clinic%20-%20Jhelum!5e0!3m2!1sen!2s!4v1766559717892!5m2!1sen!2s"
};

export const NAV_LINKS: NavLink[] = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export const SERVICES_DATA: Service[] = [
  {
    id: "1",
    title: "General Dentistry",
    description: "Routine checkups, cleanings, and preventative care to keep your smile healthy.",
    icon: "Stethoscope"
  },
  {
    id: "2",
    title: "Root Canal Therapy",
    description: "Expert endodontic treatment to save damaged teeth and eliminate pain.",
    icon: "HeartPulse"
  },
  {
    id: "3",
    title: "Dental Implants",
    description: "Permanent and natural-looking solutions for missing teeth using high-grade materials.",
    icon: "ShieldCheck"
  },
  {
    id: "4",
    title: "Orthodontics",
    description: "Braces and aligners to correct bite issues and straighten your teeth for a perfect smile.",
    icon: "Activity"
  },
  {
    id: "5",
    title: "Teeth Whitening",
    description: "Professional whitening services to remove stains and brighten your smile significantly.",
    icon: "Sparkles"
  },
  {
    id: "6",
    title: "Cosmetic Dentistry",
    description: "Veneers and aesthetic procedures designed to enhance the appearance of your smile.",
    icon: "Smile"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Ahmed Raza",
    rating: 5,
    content: "Excellent service and very professional staff. Dr. Talha explained everything clearly before starting the procedure. Highly recommended for any dental work in Jhelum!",
    date: "2 months ago"
  },
  {
    id: "2",
    name: "Saira Khan",
    rating: 5,
    content: "The clinic is very clean and follows strict hygiene protocols. I had my wisdom tooth removed here, and the experience was painless and smooth.",
    date: "1 month ago"
  },
  {
    id: "3",
    name: "Usman Malik",
    rating: 4,
    content: "Good experience for my regular scaling and polishing. Very gentle and efficient. The appointment was on time which I really appreciated.",
    date: "3 weeks ago"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Expert Care",
    description: "Experienced professionals dedicated to your oral health and comfort.",
    icon: <Award className="w-8 h-8 text-cyan-600" />
  },
  {
    title: "Modern Equipment",
    description: "We use the latest dental technology for precise and painless treatments.",
    icon: <Sparkles className="w-8 h-8 text-cyan-600" />
  },
  {
    title: "Hygiene Focused",
    description: "Sterilized environments following international safety and medical standards.",
    icon: <ShieldCheck className="w-8 h-8 text-cyan-600" />
  },
  {
    title: "Patient First",
    description: "Personalized treatment plans tailored specifically to your unique needs.",
    icon: <UserRound className="w-8 h-8 text-cyan-600" />
  }
];
