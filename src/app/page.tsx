import { getCouples } from '@/lib/data';
import CoupleCard from '@/components/couple-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const couples = getCouples();

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl tracking-tight mb-4">
          Celebrá el amor, simplificá los regalos.
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-foreground/80 mb-8">
          Explorá las listas de casamiento de parejas increíbles. Encontrá el regalo perfecto y sé parte de su historia.
        </p>
        <Button size="lg" asChild>
          <Link href="/registro">
            Crear mi lista gratis
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </section>

      <section>
        <h2 className="text-3xl font-headline text-center mb-10">Listas Recientes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {couples.map((couple) => (
            <CoupleCard key={couple.id} couple={couple} />
          ))}
        </div>
      </section>
    </div>
  );
}
