import { useState, useEffect } from 'react';

interface CompanyData {
  company: {
    name: string;
    tagline: string;
    description: string;
    website: string;
    email: string;
    phone: string;
    location: string;
    founded: string;
    employees: string;
    industry: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
    primaryCTA: string;
    secondaryCTA: string;
    stats: Array<{
      value: string;
      label: string;
    }>;
  };
  services: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  stats: Array<{
    icon: string;
    value: string;
    label: string;
    description: string;
  }>;
  industries: Array<{
    name: string;
    description: string;
  }>;
  vision: string;
  mission: string;
  coreValues: string[];
}

export function useData() {
  const [data, setData] = useState<CompanyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/data/data.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        return response.json();
      })
      .then((jsonData) => {
        setData(jsonData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { data, loading, error };
}
