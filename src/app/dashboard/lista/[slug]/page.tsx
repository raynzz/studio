'use client';

import { notFound } from 'next/navigation';
import { getListBySlug, formatCurrency } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Gift, PlusCircle, MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

type AdminListPageProps = {
  params: {
    slug: string;
  };
};

export default function AdminListPage({ params }: AdminListPageProps) {
  const slug = params.slug;
  const list = getListBySlug(slug);

  if (!list) {
    notFound();
  }
  
  const gifts = Object.values(list.gifts);

  return (
    <div>
        <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Regalos</h1>
            <div className="ml-auto flex items-center gap-2">
                <Button size="sm" className="h-8 gap-1" asChild>
                    <Link href={`/dashboard/lista/${slug}/agregar-regalo`}>
                        <PlusCircle className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            Agregar Regalo
                        </span>
                    </Link>
                </Button>
            </div>
        </div>

        <Card className="mt-4">
            <CardHeader>
                <CardTitle>Tus Regalos</CardTitle>
                <CardDescription>
                    Administrá los regalos de tu lista. Podés agregar nuevos, editarlos o eliminarlos.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="hidden w-[100px] sm:table-cell">
                                <span className="sr-only">Imagen</span>
                            </TableHead>
                            <TableHead>Título</TableHead>
                            <TableHead>Estado</TableHead>
                            <TableHead className="hidden md:table-cell">
                                Precio
                            </TableHead>
                            <TableHead className="hidden md:table-cell">
                                Recaudado
                            </TableHead>
                            <TableHead>
                                <span className="sr-only">Acciones</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {gifts.map(gift => {
                            const giftImage = PlaceHolderImages.find(p => p.imageUrl === gift.imageUrl);
                            return (
                                <TableRow key={gift.id}>
                                    <TableCell className="hidden sm:table-cell">
                                        <Image
                                        alt={gift.title}
                                        className="aspect-square rounded-md object-cover"
                                        height="64"
                                        src={gift.imageUrl}
                                        width="64"
                                        data-ai-hint={giftImage?.imageHint}
                                        />
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        {gift.title}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={gift.status === 'completed' ? 'default' : 'outline'}>{gift.status}</Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        {formatCurrency(gift.targetAmount, 'ARS')}
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        {formatCurrency(gift.amountRaised, 'ARS')}
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                            aria-haspopup="true"
                                            size="icon"
                                            variant="ghost"
                                            >
                                            <MoreHorizontal className="h-4 w-4" />
                                            <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                                            <DropdownMenuItem>
                                                <Edit className="mr-2 h-4 w-4" />
                                                Editar
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Eliminar
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
                 {gifts.length === 0 && (
                    <div className="text-center py-10">
                        <p className="text-muted-foreground">Aún no has agregado ningún regalo.</p>
                        <Button size="sm" className="mt-4" asChild>
                            <Link href={`/dashboard/lista/${slug}/agregar-regalo`}>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Agregar tu primer regalo
                            </Link>
                        </Button>
                    </div>
                )}
            </CardContent>
            <CardFooter>
                 <div className="text-xs text-muted-foreground">
                    Mostrando <strong>1-{gifts.length}</strong> de <strong>{gifts.length}</strong> regalos
                </div>
            </CardFooter>
        </Card>
    </div>
  );
}
