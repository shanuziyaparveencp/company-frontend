// types/blog.ts
export interface Blog {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  category: 'ERP Systems' | 'Cloud Solutions' | 'Mobile Apps' | 'Web Development' | 'AI & Automation' | 'All';
  slug: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  filter: 'All' | 'Crypto' | 'Bitcoin' | 'NFT' | 'Tread';
}