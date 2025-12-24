
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  content: string;
  date: string;
}

export interface NavLink {
  name: string;
  path: string;
}
