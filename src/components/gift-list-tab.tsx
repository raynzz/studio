import type { Couple } from '@/lib/types';
import GiftCard from './gift-card';

export default function GiftListTab({ couple }: { couple: Couple }) {
  const gifts = Object.values(couple.gifts);

  if (gifts.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <h3 className="text-2xl font-headline">Nuestra lista de regalos</h3>
        <p>Pronto compartiremos nuestras ideas de regalos. ¡Gracias por visitarnos!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-4xl font-headline text-center mb-10">Nuestra lista de regalos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {gifts.map(gift => <GiftCard key={gift.id} gift={gift} />)}
      </div>
    </div>
  );
}
