export interface LearningStep {
  id: number;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  image: string;
  fallbackImage?: string;
  longDescription: {
    en: string;
    ar: string;
  };
  links?: {
    en: { label: string; url: string }[];
    ar: { label: string; url: string }[];
  };
}
