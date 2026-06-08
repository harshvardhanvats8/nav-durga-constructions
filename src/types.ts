export interface Service {
  id: string;
  category: 'construction' | 'property' | 'architecture' | 'additional';
  title: string;
  shortDesc: string;
  features: string[];
  imageUrl: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  category: 'Residential' | 'Commercial' | 'Interior' | 'Plot/Land';
  status: 'Completed' | 'Ongoing' | 'Upcoming';
  imageUrl: string;
  description: string;
  size?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface InquiryFormData {
  name: string;
  phone: string;
  service: string;
  budget: string;
  message?: string;
}

export interface LeadSubmission {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  service: string;
  budget: string;
  message?: string;
  status: 'new' | 'contacted' | 'resolved';
}
