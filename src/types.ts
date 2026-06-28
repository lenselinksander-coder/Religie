export interface TimelineEvent {
  year: string;
  title: string;
  category: "pre-colonial" | "missionary" | "academic" | "modern";
  description: string;
  source: string;
}

export interface CosmologyAspect {
  name: string;
  role: string;
  symbol: string;
  gender: "Mannelijk" | "Vrouwelijk" | "Dualistisch";
  concept: string;
  attributes: string[];
}

export interface RitualDetail {
  name: string;
  translation: string;
  purpose: string;
  description: string;
  stepsOrRoles: string[];
  location: string;
}

export interface HolySpace {
  name: string;
  meaning: string;
  physicalForm: string;
  spiritualRole: string;
}

export interface EcoRegulation {
  level: string;
  mechanism: string;
  description: string;
  example: string;
}
