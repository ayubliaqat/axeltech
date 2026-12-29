export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'PKR';

export interface EstimatorOption {
  id: string;
  label: string;
  description?: string;
  price: number; // Base price in USD
  weeks: number; // Added timeline in weeks
  phase?: 'Discovery' | 'Design' | 'Development' | 'QA & Launch';
}

export interface EstimatorGroup {
  id: string;
  title: string;
  subtitle?: string;
  type: 'single' | 'multi'; // radio vs checkbox
  required?: boolean;
  defaultSelected?: string[];
  options: EstimatorOption[];
}

export interface ServiceEstimatorConfig {
  slug: string;
  title: string;
  subtitle: string;
  basePrice: number; // USD
  baseWeeks: number;
  billingModel: 'project' | 'monthly';
  groups: EstimatorGroup[];
}