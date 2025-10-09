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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const formSchema = z.object({
  title: z.string().min(1, 'El título es requerido.'),
  description: z.string().min(1, 'La descripción es requerida.'),
  category: z.string().min(1, 'La categoría es requerida.'),
  imageUrl: z.string().url('Debe ser una URL válida.'),
  type: z.enum(['single', 'shared'], { required_error: 'Debes seleccionar un tipo de regalo.' }),
  targetAmount: z.preprocess(
    (a) => parseFloat(z.string().parse(a)),
    z.number().positive('El monto debe ser un número positivo.')
  ),
});

export default function AddGiftPage({ params }: { params: { slug: string } }) {
  const { toast } = useToast();
  const router = useRouter();
  const slug = params.slug;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
      imageUrl: '',
      targetAmount: 0,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Aquí iría la lógica para agregar el regalo a la lista
    toast({
      title: '¡Regalo agregado!',
      description: `El regalo "${values.title}" ha sido agregado a tu lista.`,
    });
    router.push(`/dashboard/lista/${slug}`);
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <h1 className="font-headline text-4xl md:text-5xl mb-10">Agregar Nuevo Regalo</h1>
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Completá los detalles del regalo</CardTitle>
            </CardHeader>
            <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Título del Regalo</FormLabel>
                            <FormControl>
                                <Input placeholder="Ej: Noche de hotel en Bariloche" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Descripción</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Describí este regalo para tus invitados..." {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Categoría</FormLabel>
                            <FormControl>
                                <Input placeholder="Ej: Luna de Miel" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="imageUrl"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>URL de la Imagen</FormLabel>
                            <FormControl>
                                <Input placeholder="https://ejemplo.com/imagen.jpg" {...field} />
                            </FormControl>
                            <FormDescription>Buscá una imagen online y pegá el enlace aquí.</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="type"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                            <FormLabel>Tipo de Regalo</FormLabel>
                            <FormControl>
                                <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="flex flex-col space-y-1"
                                >
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                    <RadioGroupItem value="single" />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                    Regalo único (un solo invitado puede comprarlo)
                                    </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                    <RadioGroupItem value="shared" />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                    Regalo compartido (varios invitados pueden aportar)
                                    </FormLabel>
                                </FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="targetAmount"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Monto Total (AR$)</FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="Ej: 50000" {...field} />
                            </FormControl>
                            <FormDescription>El valor total del regalo o del objetivo a alcanzar.</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="flex justify-end">
                        <Button type="submit">Agregar Regalo</Button>
                    </div>
                </form>
            </Form>
            </CardContent>
        </Card>
    </div>
  );
}
