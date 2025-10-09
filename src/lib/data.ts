import type { AppData, Couple } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/error/400/300';

const data: AppData = {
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
  couples: {
    "raynerteran": {
      "id": "cpl_raynerteran",
      "slug": "raynerteran",
      "public": true,
      "names": {
        "person1": { "first": "Rayner", "last": "Terán" },
        "person2": { "first": "Gabriela", "last": "Ferrer" }
      },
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
        "ceremony": {
          "published": true,
          "name": "Parroquia Nuestra Señora de la Guardia",
          "addressText": "Carlos Francisco Melo 2902, B1602CXE Florida, Provincia de Buenos Aires, Argentina",
          "geo": { "lat": -34.53473, "lng": -58.49012 },
          "datetime": "2025-12-06T17:30:00-03:00"
        },
        "party": {
          "published": true,
          "name": "Darwin Buen Ayre",
          "addressText": "B1609 Boulogne, Provincia de Buenos Aires, Argentina",
          "geo": { "lat": -34.51045, "lng": -58.55673 },
          "datetime": "2025-12-06T19:00:00-03:00"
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
        "gft_lvj_001": {
          "id": "gft_lvj_001",
          "title": "Lavavajillas",
          "description": "Un lavavajillas para hacer nuestra vida más fácil. ¡Menos tiempo lavando, más tiempo para nosotros! Nos ayudará a mantener la cocina reluciente y a disfrutar más de nuestras comidas juntos.",
          "category": "Electrodomésticos",
          "imageUrl": getImage("gift_lavavajillas"),
          "type": "shared",
          "targetAmount": 600000,
          "amountRaised": 150000,
          "allowOverfunding": false,
          "status": "partial",
          "contributions": {}
        },
        "gft_trg_002": {
          "id": "gft_trg_002",
          "title": "Tragos en rooftop de Nueva York",
          "description": "¡Ayudanos a brindar por nuestro amor con unas vistas espectaculares de la Gran Manzana! Un momento inolvidable en nuestra luna de miel, disfrutando de un atardecer y la magia de Nueva York.",
          "category": "Luna de miel",
          "imageUrl": getImage("gift_ny_rooftop"),
          "type": "single",
          "targetAmount": 130000,
          "amountRaised": 0,
          "allowOverfunding": false,
          "status": "available",
          "contributions": {}
        }
      },
      "share": {
        "publicUrl": "https://alistate.net/lista/raynerteran",
        "links": {
          "whatsapp": "https://wa.me/?text=https%3A%2F%2Falistate.net%2Flista%2Fraynerteran",
          "facebook": "https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Falistate.net%2Flista%2Fraynerteran"
        }
      }
    },
    "joseysofia": {
      "id": "cpl_joseysofia",
      "slug": "jose-wright-sofia-caballero",
      "public": true,
      "names": {
        "person1": { "first": "José", "last": "Wright" },
        "person2": { "first": "Sofía", "last": "Caballero" }
      },
      "activation": { "status": "active" },
      "tabs": { "showGifts": true, "showGallery": true, "showEvents": true, "showShare": true },
      "events": {},
      "gallery": { "coverUrl": getImage("cover_joseysofia"), "images": [], "videos": [] },
      "gifts": {
        "gft_mix_101": {
          "id": "gft_mix_101",
          "title": "Set de Sábanas Premium",
          "description": "Para que nuestras noches de recién casados sean aún más especiales. Un juego de sábanas suaves y de alta calidad para empezar nuestros días con la mejor energía.",
          "category": "Textiles",
          "imageUrl": getImage("gift_sabanas"),
          "type": "single",
          "targetAmount": 95000,
          "amountRaised": 95000,
          "allowOverfunding": false,
          "status": "completed",
          "contributions": {}
        },
        "gft_cmp_102": {
          "id": "gft_cmp_102",
          "title": "Aporte para Heladera",
          "description": "¡Una heladera nueva para nuestro nidito de amor! Tu aporte nos ayudará a conservar nuestros alimentos y a preparar comidas deliciosas para recibir a nuestros seres queridos.",
          "category": "Electrodomésticos",
          "imageUrl": getImage("gift_heladera"),
          "type": "shared",
          "targetAmount": 700000,
          "amountRaised": 320000,
          "allowOverfunding": true,
          "status": "partial",
          "contributions": {}
        }
      },
      "share": {
        "publicUrl": "https://alistate.net/lista/jose-wright-sofia-caballero",
        "links": {
          "whatsapp": "https://wa.me/?text=https%3A%2F%2Falistate.net%2Flista%2Fjose-wright-sofia-caballero"
        }
      }
    }
  }
};

export function getCouples(): Couple[] {
  return Object.values(data.couples).filter(
    (couple) => couple.public && couple.activation.status === 'active'
  );
}

export function getCoupleBySlug(slug: string): Couple | undefined {
  return Object.values(data.couples).find((couple) => couple.slug === slug);
}

export function getSettings() {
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
