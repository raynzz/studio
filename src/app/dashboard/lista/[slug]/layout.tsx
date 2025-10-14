
'use client';

import Link from 'next/link';
import {
  Bell,
  Gift,
  Home,
  LineChart,
  Package,
  Package2,
  Settings,
  Users,
  CalendarDays,
  Images,
  Eye,
  Menu
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getListBySlug } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function DashboardListLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const list = getListBySlug(params.slug);

  if (!list) {
    notFound();
  }

  const navLinks = [
    { href: `/dashboard/lista/${params.slug}`, icon: Gift, label: 'Regalos' },
    { href: `/dashboard/lista/${params.slug}/gestionar-eventos`, icon: CalendarDays, label: 'Eventos' },
    { href: `/dashboard/lista/${params.slug}/galeria`, icon: Images, label: 'Galería' },
    { href: `/dashboard/lista/${params.slug}/analiticas`, icon: LineChart, label: 'Analíticas' },
    { href: `/dashboard/lista/${params.slug}/ajustes`, icon: Settings, label: 'Ajustes' },
  ];
  
  const NavContent = () => (
    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
        >
          <link.icon className="h-4 w-4" />
          {link.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
              <Package2 className="h-6 w-6 text-primary" />
              <span className="">Mis Listas</span>
            </Link>
          </div>
          <div className="flex-1">
            <NavContent />
          </div>
          <div className="mt-auto p-4">
            <Card>
              <CardHeader className="p-2 pt-0 md:p-4">
                <CardTitle>Ver tu página</CardTitle>
                <CardDescription>
                  Así es como tus invitados verán tu lista. Abrí el enlace para compartirlo.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                <Button size="sm" className="w-full" asChild>
                  <Link href={`/lista/${params.slug}`} target="_blank">
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Página Pública
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="shrink-0 md:hidden"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col">
                <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                    <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
                    <Package2 className="h-6 w-6 text-primary" />
                    <span className="">Mis Listas</span>
                    </Link>
                </div>
                <NavContent />
                 <div className="mt-auto p-4">
                    <Card>
                    <CardHeader className="p-2 pt-0 md:p-4">
                        <CardTitle>Ver tu página</CardTitle>
                        <CardDescription>
                        Así es como tus invitados verán tu lista.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                        <Button size="sm" className="w-full" asChild>
                        <Link href={`/lista/${params.slug}`} target="_blank">
                            <Eye className="mr-2 h-4 w-4" />
                            Ver Página Pública
                        </Link>
                        </Button>
                    </CardContent>
                    </Card>
                </div>
              </SheetContent>
            </Sheet>
           <div className='w-full'>
                <h1 className="font-semibold text-lg md:text-2xl">{list.title}</h1>
           </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-gray-50/50">
          {children}
        </main>
      </div>
    </div>
  );
}
