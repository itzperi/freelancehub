export type UserType = 'freelancer' | 'client' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  type: UserType;
  avatar?: string;
  verified?: boolean;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  budget: number;
  budgetType: 'fixed' | 'hourly';
  skills: string[];
  postedBy: string; // client name
  postedAt: string;
  type: string;
  location?: string;
}

export interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}
