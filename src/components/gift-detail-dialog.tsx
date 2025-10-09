'use client';
import { useState } from 'react';
import Image from 'next/image';
import { formatCurrency, getSettings } from '@/lib/data';
import type { Gift } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Gift as GiftIcon, CheckCircle2, BotMessageSquare, Loader, ArrowLeft, PartyPopper } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { useToast } from '@/hooks/use-toast';
import { generateThankYouNote } from '@/ai/flows/generate-thank-you-note';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { MercadoPagoIcon } from './icons/mercadopago';
import { BankIcon } from './icons/bank';

type CheckoutStep = 'details' | 'form' | 'confirmation';

export default function GiftDetailDialog({ gift }: { gift: Gift }) {
  const { toast } = useToast();
  const [contributionAmount, setContributionAmount] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [thankYouNote, setThankYouNote] = useState('');
  const [giverName, setGiverName] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>('details');
  const [checkoutAmount, setCheckoutAmount] = useState(0);

  const isCompleted = gift.status === 'completed';
  const progress = gift.targetAmount > 0 ? (gift.amountRaised / gift.targetAmount) * 100 : 0;
  const settings = getSettings();
  const giftImage = PlaceHolderImages.find(p => p.imageUrl === gift.imageUrl);

  const handleGiftAction = (amount: number) => {
    if (isNaN(amount) || amount <= 0) {
      toast({
        variant: 'destructive',
        title: 'Monto inválido',
        description: 'Por favor, ingresá un monto válido.',
      });
      return;
    }
    setCheckoutAmount(amount);
    setCheckoutStep('form');
  };

  const handleConfirmPayment = () => {
    // Aquí iría la lógica real de procesamiento de pago
    setCheckoutStep('confirmation');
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

  const renderDetailsView = () => (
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
                    <Button onClick={() => handleGiftAction(parseFloat(contributionAmount))}>
                      <GiftIcon className="mr-2 h-4 w-4" />
                      Aportar
                    </Button>
                  </div>
                </>
              ) : (
                <Button className="w-full text-lg py-6" onClick={() => handleGiftAction(gift.targetAmount)}>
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
  );

  const renderCheckoutForm = () => (
    <div>
        <Button variant="ghost" size="sm" onClick={() => setCheckoutStep('details')} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al regalo
        </Button>
        <div className="text-center mb-6">
            <h2 className="text-2xl font-headline">Estás regalando</h2>
            <p className="text-4xl font-bold text-primary">{formatCurrency(checkoutAmount, settings.currency)}</p>
            <p className="text-muted-foreground">para "{gift.title}"</p>
        </div>
        
        <div className="space-y-4 max-w-md mx-auto">
            <h3 className="font-semibold text-lg">Tus datos</h3>
            <div className="space-y-2">
                <Label htmlFor="checkoutGiverName">Tu nombre completo</Label>
                <Input id="checkoutGiverName" placeholder="Ej: Juan Pérez" />
            </div>
             <div className="space-y-2">
                <Label htmlFor="checkoutGiverEmail">Tu email</Label>
                <Input id="checkoutGiverEmail" type="email" placeholder="juan.perez@email.com" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="checkoutMessage">Mensaje para la pareja (opcional)</Label>
                <Textarea id="checkoutMessage" placeholder="¡Muchas felicidades en su día!" />
            </div>

            <div className="pt-4">
                <h3 className="font-semibold text-lg">Seleccioná tu método de pago</h3>
                 <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline" className="h-20 flex-col gap-2" onClick={handleConfirmPayment}>
                        <MercadoPagoIcon className="h-8 w-auto" />
                        <span>Pagar con Mercado Pago</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col gap-2" onClick={handleConfirmPayment}>
                        <BankIcon className="h-8 w-auto" />
                        <span>Transferencia Bancaria</span>
                    </Button>
                </div>
            </div>
        </div>
    </div>
  );

  const renderConfirmation = () => (
    <div className="text-center py-10">
        <PartyPopper className="mx-auto h-16 w-16 text-primary mb-4" />
        <h2 className="text-3xl font-headline mb-2">¡Tu regalo fue enviado!</h2>
        <p className="text-muted-foreground mb-6">Muchas gracias por ser parte de este momento tan especial.</p>
        <p className="font-semibold text-lg">Recibirás un email con los detalles de tu contribución.</p>
    </div>
  );


  return (
    <DialogContent className="max-w-3xl">
      {checkoutStep === 'details' && renderDetailsView()}
      {checkoutStep === 'form' && renderCheckoutForm()}
      {checkoutStep === 'confirmation' && renderConfirmation()}
    </DialogContent>
  );
}
