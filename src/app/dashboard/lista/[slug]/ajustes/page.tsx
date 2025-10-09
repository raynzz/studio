'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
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
import { getListBySlug } from '@/lib/data';

const formSchema = z.object({
  firstName: z.string().min(1, 'El nombre es requerido.'),
  lastName: z.string().min(1, 'El apellido es requerido.'),
  slug: z.string().min(3, 'La URL debe tener al menos 3 caracteres.').regex(/^[a-z0-9-]+$/, 'Solo se permiten letras minúsculas, números y guiones.'),
  title: z.string().min(1, 'El título es requerido'),
});

export default function SettingsPage({ params }: { params: { slug: string } }) {
  const { toast } = useToast();
  const router = useRouter();
  const slug = params.slug;
  const list = getListBySlug(slug);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: list?.creator.first || '',
      lastName: list?.creator.last || '',
      slug: list?.slug || '',
      title: list?.title || '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: '¡Ajustes guardados!',
      description: 'La información de tu lista ha sido actualizada.',
    });
    router.push(`/dashboard/lista/${slug}`);
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <h1 className="font-headline text-4xl md:text-5xl mb-10">Ajustes de la Lista</h1>
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Información General</CardTitle>
                <CardDescription>Esta información se usará para personalizar tu página.</CardDescription>
            </CardHeader>
            <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="space-y-4">
                     <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Título de la Lista</FormLabel>
                            <FormControl>
                                <Input placeholder="Ej: Mis 30, Festejo de Graduación" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Tu Nombre</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: Ana" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="lastName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Tu Apellido</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: Pérez" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>URL de la lista</FormLabel>
                        <FormControl>
                            <div className="flex items-center">
                                <span className="text-sm text-muted-foreground bg-muted px-3 py-2 rounded-l-md border border-r-0">
                                    alistate.net/lista/
                                </span>
                                <Input placeholder="mis-30-ana" {...field} className="rounded-l-none" />
                            </div>
                        </FormControl>
                        <FormDescription>
                            Esta será la dirección pública de tu lista. Usá solo letras, números y guiones.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                
                <div className="flex justify-end">
                    <Button type="submit">
                        Guardar Ajustes
                    </Button>
                </div>
                </form>
            </Form>
            </CardContent>
        </Card>
    </div>
  );
}
