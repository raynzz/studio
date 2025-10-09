import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getCoupleBySlug } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Gift, CalendarDays, Images, Share2 } from 'lucide-react';
import GiftListTab from '@/components/gift-list-tab';
import EventsTab from '@/components/events-tab';
import GalleryTab from '@/components/gallery-tab';
import ShareTab from '@/components/share-tab';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type CouplePageProps = {
  params: {
    slug: string;
  };
};

export default function CouplePage({ params }: CouplePageProps) {
  const slug = params.slug;
  const couple = getCoupleBySlug(slug);

  if (!couple) {
    notFound();
  }

  const coverImage = PlaceHolderImages.find(p => p.imageUrl === couple.gallery.coverUrl);

  return (
    <>
      <section className="relative h-[50vh] min-h-[300px] md:h-[60vh] w-full text-white">
        <Image
          src={couple.gallery.coverUrl}
          alt={`Portada de ${couple.names.person1.first} y ${couple.names.person2.first}`}
          fill
          className="object-cover"
          priority
          data-ai-hint={coverImage?.imageHint}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
          <p className="text-lg md:text-xl mb-2">Nos casamos</p>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl">
            {couple.names.person1.first} & {couple.names.person2.first}
          </h1>
        </div>
      </section>

      <div className="container mx-auto -mt-12 md:-mt-16 relative z-20 px-4">
        <Tabs defaultValue="gifts" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto md:h-12 p-2 rounded-xl bg-card shadow-lg">
            {couple.tabs.showGifts && (
              <TabsTrigger value="gifts" className="flex-1 text-base py-2">
                <Gift className="mr-2 h-5 w-5" />
                Regalos
              </TabsTrigger>
            )}
            {couple.tabs.showEvents && (
              <TabsTrigger value="events" className="flex-1 text-base py-2">
                <CalendarDays className="mr-2 h-5 w-5" />
                Eventos
              </TabsTrigger>
            )}
            {couple.tabs.showGallery && (
              <TabsTrigger value="gallery" className="flex-1 text-base py-2">
                <Images className="mr-2 h-5 w-5" />
                Galería
              </TabsTrigger>
            )}
            {couple.tabs.showShare && (
              <TabsTrigger value="share" className="flex-1 text-base py-2">
                <Share2 className="mr-2 h-5 w-5" />
                Compartir
              </TabsTrigger>
            )}
          </TabsList>

          <div className="mt-8">
            {couple.tabs.showGifts && (
              <TabsContent value="gifts">
                <GiftListTab couple={couple} />
              </TabsContent>
            )}
            {couple.tabs.showEvents && (
              <TabsContent value="events">
                <EventsTab couple={couple} />
              </TabsContent>
            )}
            {couple.tabs.showGallery && (
              <TabsContent value="gallery">
                <GalleryTab couple={couple} />
              </TabsContent>
            )}
             {couple.tabs.showShare && (
              <TabsContent value="share">
                <ShareTab couple={couple} />
              </TabsContent>
            )}
          </div>
        </Tabs>
      </div>
    </>
  );
}
