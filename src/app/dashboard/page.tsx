'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Gift, Settings } from 'lucide-react';
import { getListsForUser } from '@/lib/data';
import type { Wishlist } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DashboardPage() {
  const router = useRouter();
  const [userLists, setUserLists] = useState<Wishlist[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    if (!userLoggedIn) {
      router.push('/login');
    } else {
      // Simular la carga de las listas del usuario
      const allLists = getListsForUser();
      setUserLists(allLists); 
      setIsLoading(false);
    }
  }, [router]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p>Cargando tu panel...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl">Tu Panel</h1>
        <Button asChild>
          <Link href="/dashboard/crear-lista">
            <PlusCircle className="mr-2 h-5 w-5" />
            Crear Nueva Lista
          </Link>
        </Button>
      </div>

      {userLists.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {userLists.map((list) => {
            const coverImage = PlaceHolderImages.find(p => p.imageUrl === list.gallery.coverUrl);
            const totalGifts = Object.keys(list.gifts).length;
            const completedGifts = Object.values(list.gifts).filter(g => g.status === 'completed').length;
            
            return (
              <Card key={list.id} className="overflow-hidden">
                 <CardHeader className="p-0 relative">
                  <div className="relative aspect-[16/9] w-full">
                     <Image
                      src={list.gallery.coverUrl}
                      alt={`Foto de ${list.title}`}
                      fill
                      className="object-cover"
                      data-ai-hint={coverImage?.imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                    <CardTitle className="font-headline text-3xl text-primary">
                        {list.title}
                    </CardTitle>
                    <CardDescription className="mt-2">
                        <Link href={`/lista/${list.slug}`} className="text-sm text-muted-foreground hover:underline" target="_blank">
                            /lista/{list.slug}
                        </Link>
                    </CardDescription>
                    
                    <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                        <div className="p-4 rounded-lg bg-accent/50">
                            <Gift className="mx-auto h-8 w-8 text-primary mb-2" />
                            <p className="text-2xl font-bold">{completedGifts}/{totalGifts}</p>
                            <p className="text-sm text-muted-foreground">Regalos recibidos</p>
                        </div>
                        <Link href={`/dashboard/lista/${list.slug}`} className="block p-4 rounded-lg bg-accent/50 hover:bg-accent transition-colors">
                            <Settings className="mx-auto h-8 w-8 text-primary mb-2" />
                             <p className="text-2xl font-bold">&nbsp;</p>
                            <p className="text-sm text-muted-foreground">Administrar</p>
                        </Link>
                    </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="text-center py-16">
          <CardContent className="pt-6">
            <CardTitle className="font-headline text-3xl">¡Bienvenido/a a A-Listate!</CardTitle>
            <CardDescription className="max-w-md mx-auto mt-2">
                Parece que todavía no tenés ninguna lista de deseos. ¿Listo/a para empezar a crear la tuya?
            </CardDescription>
            <Button className="mt-6" asChild>
              <Link href="/dashboard/crear-lista">
                <PlusCircle className="mr-2 h-5 w-5" />
                Crear mi Primera Lista
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
