'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { getCoupleBySlug } from '@/lib/data';
import { Trash, Upload } from 'lucide-react';
import Image from 'next/image';

const imageSchema = z.object({
  url: z.string().url('La URL no es válida'),
  caption: z.string().optional(),
});

const formSchema = z.object({
  coverUrl: z.string().url('La URL de portada no es válida'),
  images: z.array(imageSchema),
});

export default function ManageGalleryPage({ params }: { params: { slug: string } }) {
  const { toast } = useToast();
  const router = useRouter();
  const slug = params.slug;
  const couple = getCoupleBySlug(slug);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      coverUrl: couple?.gallery.coverUrl || '',
      images: couple?.gallery.images || [],
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "images"
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: '¡Galería actualizada!',
      description: 'Tus fotos han sido guardadas con éxito.',
    });
    router.push(`/dashboard/lista/${slug}`);
  }

  const coverUrlValue = form.watch('coverUrl');

  return (
    <div className="container mx-auto px-4 py-12">
        <h1 className="font-headline text-4xl md:text-5xl mb-10">Gestionar Galería de Fotos</h1>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Foto de Portada</CardTitle>
                        <CardDescription>Esta es la imagen principal que se muestra en tu página. Usá una URL de una imagen pública.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <FormField
                            control={form.control}
                            name="coverUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>URL de la Imagen de Portada</FormLabel>
                                    <FormControl>
                                        <Input placeholder="https://ejemplo.com/portada.jpg" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {coverUrlValue && (
                            <div className="mt-4 relative aspect-[16/9] w-full max-w-lg rounded-md overflow-hidden">
                                <Image src={coverUrlValue} alt="Vista previa de portada" fill className="object-cover"/>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Imágenes de la Galería</CardTitle>
                        <CardDescription>Añadí las fotos que querés compartir con tus invitados.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {fields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
                                 <FormField
                                    control={form.control}
                                    name={`images.${index}.url`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>URL de la Imagen #{index + 1}</FormLabel>
                                            <FormControl>
                                                <Input placeholder="https://ejemplo.com/foto.jpg" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="button" variant="destructive" size="sm" className="absolute top-4 right-4" onClick={() => remove(index)}>
                                    <Trash className="h-4 w-4 mr-2"/>
                                    Eliminar
                                </Button>
                            </div>
                        ))}
                         <Button
                            type="button"
                            variant="outline"
                            onClick={() => append({ url: '', caption: '' })}
                        >
                            <Upload className="h-4 w-4 mr-2" />
                            Agregar Imagen
                        </Button>
                    </CardContent>
                </Card>

                <div className="flex justify-end">
                    <Button type="submit">Guardar Cambios en la Galería</Button>
                </div>
            </form>
        </Form>
    </div>
  );
}
