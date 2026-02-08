
export interface Industry {
  id: string;
  title: string;
  description: string;
  image: string;
  technicalDetails: string[];
}

export interface Capability {
  title: string;
  description: string;
  icon: string;
}

export interface QuoteFormState {
  fullName: string;
  email: string;
  company: string;
  industry: string;
  material: string;
  quantity: string;
  tolerances: string;
  message: string;
  files: File[];
}
