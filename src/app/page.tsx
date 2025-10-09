import { getCouples } from '@/lib/data';
import CoupleCard from '@/components/couple-card';

export default function Home() {
  const couples = getCouples();

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl tracking-tight mb-4">
          Celebrá el amor, simplificá los regalos.
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-foreground/80">
          Explorá las listas de casamiento de parejas increíbles. Encontrá el regalo perfecto y sé parte de su historia.
        </p>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {couples.map((couple) => (
            <CoupleCard key={couple.id} couple={couple} />
          ))}
        </div>
      </section>
    </div>
  );
}
