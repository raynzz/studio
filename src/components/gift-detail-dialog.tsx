
'use client';
import { useState } from 'react';
import Image from 'next/image';
import { formatCurrency, getSettings } from '@/lib/data';
import type { Gift } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Gift as GiftIcon, CheckCircle2, BotMessageSquare, Loader } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { useToast } from '@/hooks/use-toast';
import { generateThankYouNote } from '@/ai/flows/generate-thank-you-note';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

export default function GiftDetailDialog({ gift }: { gift: Gift }) {
  const { toast } = useToast();
  const [contributionAmount, setContributionAmount] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [thankYouNote, setThankYouNote] = useState('');
  const [giverName, setGiverName] = useState('');

  const isCompleted = gift.status === 'completed';
  const progress = gift.targetAmount > 0 ? (gift.amountRaised / gift.targetAmount) * 100 : 0;
  const settings = getSettings();
  const giftImage = PlaceHolderImages.find(p => p.imageUrl === gift.imageUrl);

  const handleContribution = () => {
    const amount = parseFloat(contributionAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        variant: 'destructive',
        title: 'Monto inválido',
        description: 'Por favor, ingresá un monto válido para tu aporte.',
      });
      return;
    }
    // Lógica para procesar el pago...
    toast({
      title: '¡Gracias por tu aporte!',
      description: `Has aportado ${formatCurrency(amount, settings.currency)}.`,
    });
    setContributionAmount('');
  };

  const handleGenerateNote = async () => {
    if (!giverName) {
      toast({
        variant: 'destructive',
        title: 'Falta el nombre',
        description: 'Por favor, decinos quién hace el regalo.',
      });
      return;
    }
    setIsGenerating(true);
    setThankYouNote('');
    try {
      const result = await generateThankYouNote({
        giftTitle: gift.title,
        giverName: giverName,
        coupleNames: 'la pareja', // Esto debería ser dinámico
      });
      setThankYouNote(result.thankYouNote);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo generar la nota de agradecimiento.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <DialogContent className="max-w-3xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col">
          <div className="relative aspect-square w-full rounded-lg overflow-hidden">
            <Image
              src={gift.imageUrl}
              alt={gift.title}
              fill
              className="object-cover"
              data-ai-hint={giftImage?.imageHint}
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
           <div className="mt-4 p-4 border rounded-lg bg-slate-50">
              <h3 className="font-semibold text-lg mb-2 flex items-center"><BotMessageSquare className="mr-2 h-5 w-5 text-primary" /> Sugerencia de nota de agradecimiento</h3>
              <p className="text-sm text-muted-foreground mb-3">¿Sos la pareja? Ingresá el nombre de quien te hace el regalo y generá una nota de agradecimiento con IA.</p>
              <div className="flex flex-col space-y-2">
                <Label htmlFor="giverName" className="text-sm font-medium">Nombre de quien regala</Label>
                <Input 
                  id="giverName"
                  placeholder="Ej: Tía Mabel"
                  value={giverName}
                  onChange={(e) => setGiverName(e.target.value)}
                  disabled={isGenerating}
                />
                <Button onClick={handleGenerateNote} disabled={isGenerating || !giverName}>
                  {isGenerating ? <><Loader className="mr-2 h-4 w-4 animate-spin" /> Generando...</> : 'Generar nota'}
                </Button>
                {thankYouNote && (
                  <Textarea
                    value={thankYouNote}
                    readOnly
                    className="mt-2 bg-white"
                    rows={4}
                  />
                )}
              </div>
            </div>
        </div>
        <div>
          <DialogHeader>
            <Badge variant="outline" className="mb-2 font-normal w-fit">{gift.category}</Badge>
            <DialogTitle className="text-3xl font-bold font-body">{gift.title}</DialogTitle>
            <DialogDescription className="text-base pt-2">
              {gift.description}
            </DialogDescription>
          </DialogHeader>

          <div className="my-6">
            {gift.type === 'shared' && (
              <div className="space-y-2">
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
             {gift.type === 'single' && !isCompleted && (
                <div className="text-2xl font-bold text-primary">
                    {formatCurrency(gift.targetAmount, settings.currency)}
                </div>
             )}
          </div>

          {!isCompleted && (
            <div className="p-4 bg-accent/50 rounded-lg">
              {gift.type === 'shared' ? (
                <>
                  <h4 className="font-semibold mb-2">Hacé tu aporte</h4>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Monto a aportar"
                      value={contributionAmount}
                      onChange={(e) => setContributionAmount(e.target.value)}
                    />
                    <Button onClick={handleContribution}>
                      <GiftIcon className="mr-2 h-4 w-4" />
                      Aportar
                    </Button>
                  </div>
                </>
              ) : (
                <Button className="w-full text-lg py-6">
                  <GiftIcon className="mr-2 h-5 w-5" />
                  Regalar {formatCurrency(gift.targetAmount, settings.currency)}
                </Button>
              )}
            </div>
          )}

           {isCompleted && (
             <div className="p-4 bg-green-100 text-green-800 rounded-lg text-center">
                <p className="font-semibold">¡Muchas gracias por este regalo!</p>
             </div>
           )}

        </div>
      </div>
    </DialogContent>
  );
}
