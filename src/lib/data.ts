
import type { AppData, Wishlist } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/error/400/300';

const initialData: AppData = {
  settings: {
    currency: "ARS",
    fees: {
      mercadoPago: { "percentage": 4.45, "iva": 21, "note": "Cargo de Mercado Pago sobre cada regalo" },
      paypal: { "percentage": 5.0, "note": "Pagos desde el exterior" }
    },
    activation: {
      amountARS: 65000,
      methods: ["cash", "bank_transfer", "mercado_pago", "paypal"]
    },
    ui: {
      dateFormat: "DD/MM/YYYY HH:mm",
      phoneMask: "+54 9 ## ####-####",
      allowOverfundingDefault: false
    }
  },
  lists: {
    "ana-mis-30": {
      "id": "lst_ana_30",
      "slug": "ana-mis-30",
      "title": "¡Mis 30!",
      "public": true,
      "creator": { "first": "Ana", "last": "Pérez" },
      "activation": {
        "status": "active"
      },
      "tabs": {
        "showGifts": true,
        "showGallery": true,
        "showEvents": true,
        "showShare": true
      },
      "events": {
        "party": {
          "published": true,
          "name": "Festejo de cumple",
          "addressText": "Salón SUM, Av. Siempreviva 123",
          "geo": { "lat": -34.53473, "lng": -58.49012 },
          "datetime": "2024-11-15T21:00:00-03:00"
        }
      },
      "gallery": {
        "coverUrl": getImage("cover_raynerteran"),
        "images": [
          { "id": "img_01", "url": getImage("gallery_raynerteran_01"), "caption": "Un momento especial", "order": 1 }
        ],
        "videos": []
      },
      "gifts": {
        "gft_viaje_001": {
          "id": "gft_viaje_001",
          "title": "Pasaje a la Patagonia",
          "description": "Un pasaje para mi próxima aventura por el sur. ¡Naturaleza, trekking y aire puro! Ayudame a cumplir este sueño.",
          "category": "Viajes",
          "imageUrl": getImage("gift_lavavajillas"),
          "type": "shared",
          "targetAmount": 250000,
          "amountRaised": 50000,
          "allowOverfunding": false,
          "status": "partial",
          "contributions": {}
        },
        "gft_curso_002": {
          "id": "gft_curso_002",
          "title": "Curso de Fotografía",
          "description": "Para capturar mejores momentos. Un curso para perfeccionar mi técnica y poder compartir fotos cada vez más lindas de mis viajes y experiencias.",
          "category": "Hobbies",
          "imageUrl": getImage("gift_ny_rooftop"),
          "type": "single",
          "targetAmount": 85000,
          "amountRaised": 0,
          "allowOverfunding": false,
          "status": "available",
          "contributions": {}
        }
      },
      "share": {
        "publicUrl": "https://alistate.net/lista/ana-mis-30",
        "links": {
          "whatsapp": "https://wa.me/?text=https%3A%2F%2Falistate.net%2Flista%2Fana-mis-30",
          "facebook": "https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Falistate.net%2Flista%2Fana-mis-30"
        }
      }
    },
    "proyecto-solidario": {
      "id": "lst_solidario",
      "slug": "proyecto-juntos",
      "title": "Proyecto Juntos",
      "public": true,
      "creator": { "first": "Comedor", "last": "Sonrisas" },
      "activation": { "status": "active" },
      "tabs": { "showGifts": true, "showGallery": true, "showEvents": false, "showShare": true },
      "events": {},
      "gallery": { "coverUrl": getImage("cover_joseysofia"), "images": [], "videos": [] },
      "gifts": {
        "gft_alimentos_101": {
          "id": "gft_alimentos_101",
          "title": "Compra de alimentos no perecederos",
          "description": "Tu aporte se destinará a la compra de alimentos para las familias que asisten al comedor. ¡Cada colaboración suma!",
          "category": "Donaciones",
          "imageUrl": getImage("gift_sabanas"),
          "type": "shared",
          "targetAmount": 150000,
          "amountRaised": 150000,
          "allowOverfunding": true,
          "status": "completed",
          "contributions": {}
        },
        "gft_utiles_102": {
          "id": "gft_utiles_102",
          "title": "Aporte para útiles escolares",
          "description": "Colaborá para que los chicos y chicas del barrio puedan empezar las clases con todo lo que necesitan en sus mochilas.",
          "category": "Donaciones",
          "imageUrl": getImage("gift_heladera"),
          "type": "shared",
          "targetAmount": 200000,
          "amountRaised": 75000,
          "allowOverfunding": true,
          "status": "partial",
          "contributions": {}
        }
      },
      "share": {
        "publicUrl": "https://alistate.net/lista/proyecto-juntos",
        "links": {
          "whatsapp": "https://wa.me/?text=https%3A%2F%2Falistate.net%2Flista%2Fproyecto-juntos"
        }
      }
    }
  }
};

function getStoredData(): AppData {
    if (typeof window === 'undefined') {
        return initialData;
    }
    const stored = localStorage.getItem('wishlist_app_data');
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem('wishlist_app_data', JSON.stringify(initialData));
    return initialData;
}


export function getLists(): Wishlist[] {
  const data = getStoredData();
  return Object.values(data.lists).filter(
    (list) => list.public && list.activation.status === 'active'
  );
}

export function getListsForUser(): Wishlist[] {
    const data = getStoredData();
    return Object.values(data.lists);
}

export function getListBySlug(slug: string): Wishlist | undefined {
  const data = getStoredData();
  return Object.values(data.lists).find((list) => list.slug === slug);
}

export function createList(newListData: {
    title: string;
    firstName: string;
    lastName: string;
    slug: string;
}) {
    if (typeof window === 'undefined') return;

    const data = getStoredData();
    if (data.lists[newListData.slug]) {
        throw new Error('List with this slug already exists.');
    }

    const newList: Wishlist = {
        id: `lst_${newListData.slug}`,
        slug: newListData.slug,
        title: newListData.title,
        public: true,
        creator: { first: newListData.firstName, last: newListData.lastName },
        activation: { status: 'active' },
        tabs: { showGifts: true, showEvents: false, showGallery: false, showShare: true },
        events: {},
        gallery: { coverUrl: getImage('cover_joseysofia'), images: [], videos: [] },
        gifts: {},
        share: {
            publicUrl: `https://alistate.net/lista/${newListData.slug}`,
            links: {
                whatsapp: `https://wa.me/?text=https%3A%2F%2Falistate.net%2Flista%2F${newListData.slug}`,
            },
        },
    };

    data.lists[newListData.slug] = newList;
    localStorage.setItem('wishlist_app_data', JSON.stringify(data));
}


export function getSettings() {
  const data = getStoredData();
  return data.settings;
}

export function formatCurrency(amount: number, currencyCode: string = 'ARS') {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: currencyCode,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}
