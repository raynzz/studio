import Image from 'next/image';
import type { Couple } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function GalleryTab({ couple }: { couple: Couple }) {
  const images = couple.gallery.images;

  if (images.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <h3 className="text-2xl font-headline">Nuestra Galería</h3>
        <p>Pronto compartiremos fotos de nuestros momentos favoritos.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-4xl font-headline text-center mb-10">Nuestra Galería</h2>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
        {images.map(image => {
          const galleryImage = PlaceHolderImages.find(p => p.imageUrl === image.url);
          return (
            <div key={image.id} className="break-inside-avoid">
              <Image
                src={image.url}
                alt={image.caption || `Imagen de la galería ${image.id}`}
                width={600}
                height={400}
                className="rounded-lg shadow-md w-full h-auto"
                data-ai-hint={galleryImage?.imageHint}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
