import { useEffect, useState } from 'react';
import Navigation from '../../components/reusable/Headers/Navigation';
import Footer from '../../components/reusable/Footer/Footer';
import BlogHero from '../../components/Blogs/BlogHero';
import BlogList from '../../components/Blogs/BlogList';

import { Blog } from '../../components/Blogs/types/blogs';

interface BlogData {
  blogs: Blog[];
  faq: {
    tag: string;
    title: string;
    description: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  cta: {
    tag: string;
    title: string;
    description: string;
    buttonText: string;
  };
  footer: {
    description: string;
    newsletter: {
      title: string;
      description: string;
      placeholder: string;
      buttonText: string;
    };
  };
}

export default function BlogsPage() {
  const [data, setData] = useState<BlogData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/blogs.json')
      .then((response) => response.json())
      .then((jsonData) => {
        setData(jsonData);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading data:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-400 mb-2">Error Loading Data</h1>
          <p className="text-gray-400">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <Navigation />

      <main>
        <BlogHero />
        <BlogList blogs={data.blogs} />
       
       
      </main>

      <Footer
       
      />
    </div>
  );
}
