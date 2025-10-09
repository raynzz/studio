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
import { getCoupleBySlug } from '@/lib/data';

const formSchema = z.object({
  person1_firstName: z.string().min(1, 'El nombre es requerido.'),
  person1_lastName: z.string().min(1, 'El apellido es requerido.'),
  person2_firstName: z.string().min(1, 'El nombre es requerido.'),
  person2_lastName: z.string().min(1, 'El apellido es requerido.'),
  slug: z.string().min(3, 'La URL debe tener al menos 3 caracteres.').regex(/^[a-z0-9-]+$/, 'Solo se permiten letras minúsculas, números y guiones.'),
});

export default function SettingsPage({ params }: { params: { slug: string } }) {
  const { toast } = useToast();
  const router = useRouter();
  const slug = params.slug;
  const couple = getCoupleBySlug(slug);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      person1_firstName: couple?.names.person1.first || '',
      person1_lastName: couple?.names.person1.last || '',
      person2_firstName: couple?.names.person2.first || '',
      person2_lastName: couple?.names.person2.last || '',
      slug: couple?.slug || '',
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
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Información General</CardTitle>
                <CardDescription>Esta información se usará para personalizar tu página.</CardDescription>
            </CardHeader>
            <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Persona 1</h3>
                        <FormField
                            control={form.control}
                            name="person1_firstName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Nombre</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: Ana" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="person1_lastName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Apellido</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: Pérez" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                     <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Persona 2</h3>
                        <FormField
                            control={form.control}
                            name="person2_firstName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Nombre</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: Juan" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="person2_lastName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Apellido</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: González" {...field} />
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
                                <Input placeholder="ana-y-juan" {...field} className="rounded-l-none" />
                            </div>
                        </FormControl>
                        <FormDescription>
                            Esta será la dirección pública de su lista. Usá solo letras, números y guiones.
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
