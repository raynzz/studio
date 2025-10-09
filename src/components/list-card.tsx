import Link from 'next/link';
import Image from 'next/image';
import type { Wishlist } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Gift } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ListCardProps = {
  list: Wishlist;
};

export default function ListCard({ list }: ListCardProps) {
  const coverImage = PlaceHolderImages.find(p => p.imageUrl === list.gallery.coverUrl);

  return (
    <Link href={`/lista/${list.slug}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={list.gallery.coverUrl}
              alt={`Foto de ${list.title}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={coverImage?.imageHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className="p-6">
            <div className="flex items-center text-lg font-medium text-foreground/80">
              <Gift className="mr-2 h-4 w-4 text-primary/70" />
              <p>Lista de deseos de</p>
            </div>
            <h3 className="font-headline text-3xl mt-1 text-primary">
              {list.creator.first}
            </h3>
             <p className='text-foreground/80 -mt-1'>{list.title}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
