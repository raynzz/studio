'use client';

import { useForm, useFieldArray } from 'react-hook-form';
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
import { Trash } from 'lucide-react';

const eventSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido.'),
  datetime: z.string().min(1, 'La fecha y hora son requeridas.'),
  addressText: z.string().min(1, 'La dirección es requerida.'),
});

const formSchema = z.object({
  events: z.array(eventSchema),
});

export default function ManageEventsPage({ params }: { params: { slug: string } }) {
  const { toast } = useToast();
  const router = useRouter();
  const slug = params.slug;
  const couple = getCoupleBySlug(slug);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      events: couple ? Object.values(couple.events).map(e => ({...e, datetime: e.datetime.substring(0,16)})) : [],
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "events"
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Aquí iría la lógica para actualizar los eventos
    toast({
      title: '¡Eventos actualizados!',
      description: 'La información de tus eventos ha sido guardada.',
    });
    router.push(`/dashboard/lista/${slug}`);
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <h1 className="font-headline text-4xl md:text-5xl mb-10">Gestionar Eventos</h1>
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Editá los eventos de tu boda</CardTitle>
                <CardDescription>Añadí o modificá la información de la ceremonia, fiesta y otros momentos importantes.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        {fields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
                                <h3 className="font-semibold text-lg">Evento #{index + 1}</h3>
                                <FormField
                                    control={form.control}
                                    name={`events.${index}.name`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nombre del Evento</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Ej: Ceremonia Religiosa" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`events.${index}.datetime`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Fecha y Hora</FormLabel>
                                            <FormControl>
                                                <Input type="datetime-local" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`events.${index}.addressText`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Dirección</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Ej: Parroquia del Carmen, Salta 1234" {...field} />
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
                            onClick={() => append({ name: '', datetime: '', addressText: '' })}
                        >
                            Agregar otro Evento
                        </Button>

                        <div className="flex justify-end">
                            <Button type="submit">Guardar Cambios</Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    </div>
  );
}
