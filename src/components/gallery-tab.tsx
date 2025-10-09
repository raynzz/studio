import Image from 'next/image';
import type { Wishlist } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function GalleryTab({ list }: { list: Wishlist }) {
  const images = list.gallery.images;

  if (images.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <h3 className="text-2xl font-headline">Galería de Fotos</h3>
        <p>Pronto se compartirán fotos aquí.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-4xl font-headline text-center mb-10">Galería de Fotos</h2>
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
