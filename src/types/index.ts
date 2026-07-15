// Global GCAM Types

export interface Member {
  id: string;
  name: string;
  phone: string;
  role: 'Executive' | 'Advisory' | 'General' | 'Volunteer';
  image: string;
  email: string;
  bio: string;
}

export interface GCAMEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  category: 'Cultural' | 'Workshop' | 'Sports' | 'Fair' | 'Other';
}

export interface Advertisement {
  id: string;
  sponsorName: string;
  image: string;
  link: string;
  type: 'banner' | 'card';
  description: string;
}
