'use client';
import type { Couple } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Copy, Facebook, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// A simple WhatsApp icon SVG since lucide-react doesn't have it.
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16.75 13.96c.25.13.41.2.52.32.11.12.18.28.2.44l-.01.02c-.02.16-.07.3-.16.43s-.21.24-.35.33c-.14.09-.3.16-.48.21s-.38.08-.59.08c-.29 0-.57-.05-.84-.15s-.52-.22-.76-.38c-.24-.16-.49-.34-.73-.55s-.53-.47-.81-.76c-.28-.29-.53-.59-.75-.92s-.41-.67-.56-1.02c-.15-.35-.22-.7-.22-1.05 0-.39.08-.75.23-1.07.15-.32.35-.59.6-.8.25-.21.52-.36.82-.45.3-.09.6-.14.9-.14.2 0 .4.02.58.05.18.03.35.09.5.16s.28.17.39.29c.11.12.21.27.28.45.07.18.1.37.1.58 0 .14-.02.28-.05.41s-.08.26-.14.38c-.06.12-.13.24-.22.35l-.22.25c-.09.11-.16.2-.21.27s-.08.14-.08.2c0 .08.02.16.05.23.03.07.08.15.14.23.15.21.33.42.53.62s.42.37.65.52c.23.15.45.28.66.38.21.1.4.18.57.22.17.04.3.06.41.06.25 0 .48-.06.7-.18zM12 2a10 10 0 10.001 20.001A10 10 0 0012 2z"/>
  </svg>
);


export default function ShareTab({ couple }: { couple: Couple }) {
  const { toast } = useToast();
  const publicUrl = couple.share.publicUrl;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(publicUrl);
    toast({
      title: '¡Copiado!',
      description: 'El enlace a la lista se ha copiado a tu portapapeles.',
    });
  };

  return (
    <div>
      <h2 className="text-4xl font-headline text-center mb-10">Compartí Nuestra Alegría</h2>
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle className="text-xl">Enlace a nuestra lista</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input value={publicUrl} readOnly />
            <Button variant="outline" size="icon" onClick={copyToClipboard}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-6 flex justify-center gap-4">
            <a href={`https://wa.me/?text=¡Te%20invitamos%20a%20nuestra%20lista%20de%20casamiento!%20${encodeURIComponent(publicUrl)}`} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                <WhatsAppIcon className="h-6 w-6" />
              </Button>
            </a>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(publicUrl)}`} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                <Facebook className="h-6 w-6" />
              </Button>
            </a>
             <a href={`mailto:?subject=Nuestra%20lista%20de%20casamiento&body=¡Te%20invitamos%20a%20nuestra%20lista%20de%20casamiento!%20${encodeURIComponent(publicUrl)}`} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                <Mail className="h-6 w-6" />
              </Button>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
