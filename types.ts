import { ReactNode } from 'react';

export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface PricingPlan {
  name: string;
  price: number;
  features: string[];
  isPro?: boolean;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}
