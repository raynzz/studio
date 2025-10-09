import Image from 'next/image';
import { formatCurrency, getSettings } from '@/lib/data';
import type { Gift } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Gift as GiftIcon, CheckCircle2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import GiftDetailDialog from './gift-detail-dialog';
import { Dialog, DialogTrigger } from './ui/dialog';

export default function GiftCard({ gift }: { gift: Gift }) {
  const isCompleted = gift.status === 'completed';
  const progress = gift.targetAmount > 0 ? (gift.amountRaised / gift.targetAmount) * 100 : 0;
  const settings = getSettings();
  const giftImage = PlaceHolderImages.find(p => p.imageUrl === gift.imageUrl);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg cursor-pointer">
          <CardHeader className="p-0 relative">
            <div className="aspect-[4/3] w-full relative">
              <Image
                src={gift.imageUrl}
                alt={gift.title}
                fill
                className="object-cover"
                data-ai-hint={giftImage?.imageHint}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              {isCompleted && (
                <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                  <Badge variant="secondary" className="text-lg py-2 px-4 rounded-lg bg-accent text-accent-foreground">
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    ¡Regalado!
                  </Badge>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-4 flex-grow">
            <Badge variant="outline" className="mb-2 font-normal">{gift.category}</Badge>
            <CardTitle className="text-xl font-bold font-body leading-tight">{gift.title}</CardTitle>
            
            {gift.type === 'shared' && (
              <div className="mt-4 space-y-2">
                <Progress value={progress} className="h-2 bg-pink-100 [&>div]:bg-pink-400" />
                <div className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {formatCurrency(gift.amountRaised, settings.currency)}
                  </span>
                  {' de '}
                  <span>{formatCurrency(gift.targetAmount, settings.currency)}</span>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <div className="w-full text-center text-sm text-primary font-semibold">
              <GiftIcon className="mr-2 h-4 w-4 inline" />
              {isCompleted ? '¡Gracias!' : 'Ver detalle'}
            </div>
          </CardFooter>
        </Card>
      </DialogTrigger>
      <GiftDetailDialog gift={gift} />
    </Dialog>
  );
}
