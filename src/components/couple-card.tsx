import Link from 'next/link';
import Image from 'next/image';
import type { Couple } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Heart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type CoupleCardProps = {
  couple: Couple;
};

export default function CoupleCard({ couple }: CoupleCardProps) {
  const coverImage = PlaceHolderImages.find(p => p.imageUrl === couple.gallery.coverUrl);

  return (
    <Link href={`/lista/${couple.slug}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={couple.gallery.coverUrl}
              alt={`Foto de ${couple.names.person1.first} y ${couple.names.person2.first}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={coverImage?.imageHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className="p-6">
            <div className="flex items-center text-lg font-medium text-foreground/80">
              <Heart className="mr-2 h-4 w-4 text-primary/70" />
              <p>El casamiento de</p>
            </div>
            <h3 className="font-headline text-3xl mt-1 text-primary">
              {couple.names.person1.first} & {couple.names.person2.first}
            </h3>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
