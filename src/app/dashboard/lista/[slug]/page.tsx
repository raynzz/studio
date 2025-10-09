'use client';

import { notFound } from 'next/navigation';
import { getCoupleBySlug } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gift, CalendarDays, Images, Settings, Eye, PlusCircle, BarChartHorizontal } from 'lucide-react';
import Link from 'next/link';

type AdminListPageProps = {
  params: {
    slug: string;
  };
};

export default function AdminListPage({ params }: AdminListPageProps) {
  const slug = params.slug;
  const couple = getCoupleBySlug(slug);

  if (!couple) {
    notFound();
  }
  
  const totalGifts = Object.keys(couple.gifts).length;
  const completedGifts = Object.values(couple.gifts).filter(g => g.status === 'completed').length;
  const totalRaised = Object.values(couple.gifts).reduce((sum, gift) => sum + gift.amountRaised, 0);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl">Administrar Lista</h1>
          <p className="text-xl text-muted-foreground mt-2">{couple.names.person1.first} & {couple.names.person2.first}</p>
        </div>
        <Button variant="outline" asChild>
          <Link href={`/lista/${couple.slug}`} target="_blank">
            <Eye className="mr-2 h-5 w-5" />
            Ver Página Pública
          </Link>
        </Button>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
         <Link href={`/dashboard/lista/${slug}/analiticas`} className="block hover:shadow-lg transition-shadow rounded-lg">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Recaudado</CardTitle>
                    <span className="text-muted-foreground">$</span>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">AR$ {totalRaised.toLocaleString('es-AR')}</div>
                    <p className="text-xs text-muted-foreground">Ver detalle de analíticas</p>
                </CardContent>
            </Card>
         </Link>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Regalos Recibidos</CardTitle>
                <Gift className="text-muted-foreground h-4 w-4" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{completedGifts}/{totalGifts}</div>
                <p className="text-xs text-muted-foreground">Completados del total</p>
            </CardContent>
         </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Visitas a la lista</CardTitle>
                <Eye className="text-muted-foreground h-4 w-4" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">Últimos 30 días</p>
            </CardContent>
         </Card>
       </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center"><Gift className="mr-3 h-6 w-6 text-primary"/> Administrar Regalos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Editá, agregá o eliminá regalos de tu lista.</p>
            <Button asChild>
              <Link href={`/dashboard/lista/${slug}/agregar-regalo`}>
                <PlusCircle className="mr-2"/>Agregar Regalo
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center"><CalendarDays className="mr-3 h-6 w-6 text-primary"/> Gestionar Eventos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Informá a tus invitados sobre la ceremonia y la fiesta.</p>
            <Button variant="secondary" asChild>
                <Link href={`/dashboard/lista/${slug}/gestionar-eventos`}>Editar Eventos</Link>
            </Button>
          </CardContent>
        </Card>
         <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center"><Images className="mr-3 h-6 w-6 text-primary"/> Galería de Fotos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Compartí tus momentos favoritos con tus invitados.</p>
            <Button variant="secondary" asChild>
              <Link href={`/dashboard/lista/${slug}/galeria`}>Ir a Galería</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center"><Settings className="mr-3 h-6 w-6 text-primary"/> Ajustes de la Lista</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Personalizá la URL, los nombres y más.</p>
            <Button variant="secondary" asChild>
                <Link href={`/dashboard/lista/${slug}/ajustes`}>Configurar</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center"><BarChartHorizontal className="mr-3 h-6 w-6 text-primary"/> Analíticas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Revisá las métricas y el rendimiento de tu lista.</p>
            <Button variant="secondary" asChild>
                <Link href={`/dashboard/lista/${slug}/analiticas`}>Ver Analíticas</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
