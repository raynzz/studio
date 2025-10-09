export interface Couple {
  id: string;
  slug: string;
  public: boolean;
  names: {
    person1: { first: string; last: string };
    person2: { first: string; last: string };
  };
  activation: {
    status: 'pending' | 'active';
  };
  tabs: {
    showGifts: boolean;
    showGallery: boolean;
    showEvents: boolean;
    showShare: boolean;
  };
  events: {
    [key: string]: Event;
  };
  gallery: {
    coverUrl: string;
    images: GalleryAsset[];
    videos: any[];
  };
  gifts: {
    [key: string]: Gift;
  };
  share: {
    publicUrl: string;
    links: { [key: string]: string };
  };
}

export interface Event {
  published: boolean;
  name: string;
  addressText: string;
  geo: { lat: number; lng: number };
  datetime: string;
}

export interface GalleryAsset {
  id: string;
  url: string;
  caption: string;
  order: number;
}

export interface Gift {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  type: 'single' | 'shared';
  targetAmount: number;
  amountRaised: number;
  allowOverfunding: boolean;
  status: 'available' | 'partial' | 'completed' | 'hidden';
  contributions: {
    [key: string]: Contribution;
  };
}

export interface Contribution {
  id: string;
  createdAt: string;
  guest: { name: string; email: string };
  amount: number;
  method: 'mercado_pago' | 'bank_transfer' | 'paypal' | 'cash';
  status: 'confirmed' | 'pending_review' | 'failed' | 'refunded';
  receiptUrl: string | null;
}

export interface CouplesData {
  [key: string]: Couple;
}

export interface AppData {
  settings: any;
  couples: CouplesData;
}
