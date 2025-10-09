'use client';
import { notFound } from 'next/navigation';
import { getCoupleBySlug, formatCurrency } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Gift, Users, Wallet } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Cell } from 'recharts';

type AnalyticsPageProps = {
  params: {
    slug: string;
  };
};

// Datos simulados para los gráficos
const contributionsByDate = [
  { date: 'Mayo 1', 'Monto': 50000 },
  { date: 'Mayo 5', 'Monto': 75000 },
  { date: 'Mayo 12', 'Monto': 30000 },
  { date: 'Mayo 18', 'Monto': 120000 },
  { date: 'Mayo 25', 'Monto': 90000 },
];

const paymentMethodsData = [
    { name: 'Mercado Pago', value: 215000, fill: 'var(--color-mercado-pago)' },
    { name: 'Transferencia', value: 100000, fill: 'var(--color-transferencia)' },
    { name: 'PayPal', value: 50000, fill: 'var(--color-paypal)' },
];

const chartConfig = {
    'Monto': {
        label: 'Monto',
        color: "hsl(var(--primary))",
    },
    'mercado-pago': {
        label: 'Mercado Pago',
        color: 'hsl(var(--chart-1))',
    },
    'transferencia': {
        label: 'Transferencia',
        color: 'hsl(var(--chart-2))',
    },
    'paypal': {
        label: 'PayPal',
        color: 'hsl(var(--chart-3))',
    },
};

export default function AnalyticsPage({ params }: AnalyticsPageProps) {
  const slug = params.slug;
  const couple = getCoupleBySlug(slug);

  if (!couple) {
    notFound();
  }

  const gifts = Object.values(couple.gifts);
  const totalRaised = gifts.reduce((sum, gift) => sum + gift.amountRaised, 0);
  const totalContributions = 12; // Dato simulado
  const averageContribution = totalContributions > 0 ? totalRaised / totalContributions : 0;
  
  const topGifts = gifts
    .sort((a, b) => b.amountRaised - a.amountRaised)
    .slice(0, 5);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-headline text-4xl md:text-5xl mb-10">Analíticas de la Lista</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Recaudado</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRaised, 'ARS')}</div>
            <p className="text-xs text-muted-foreground">Suma de todas las contribuciones</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Contribuciones</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalContributions}</div>
            <p className="text-xs text-muted-foreground">Invitados que han participado</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Regalo Promedio</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(averageContribution, 'ARS')}</div>
            <p className="text-xs text-muted-foreground">Promedio por contribución</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <Card>
            <CardHeader>
                <CardTitle>Contribuciones por Fecha</CardTitle>
                <CardDescription>Evolución de los regalos recibidos en el tiempo.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={contributionsByDate} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis tickFormatter={(value) => `$${Number(value) / 1000}k`} />
                            <Tooltip 
                                cursor={false} 
                                content={<ChartTooltipContent 
                                    formatter={(value) => formatCurrency(Number(value), 'ARS')}
                                    indicator="dot" 
                                />} 
                            />
                            <Bar dataKey="Monto" fill="hsl(var(--primary))" radius={4} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Métodos de Pago Utilizados</CardTitle>
                <CardDescription>Distribución de los métodos de pago elegidos por los invitados.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
                <ChartContainer config={chartConfig} className="min-h-[200px] w-full max-w-xs">
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                             <Tooltip 
                                content={<ChartTooltipContent 
                                    nameKey="name"
                                    formatter={(value, name) => `${formatCurrency(Number(value), 'ARS')}`}
                                />} 
                            />
                            <Pie data={paymentMethodsData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {paymentMethodsData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Pie>
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Top 5 Regalos con Mayor Recaudación</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[60%]">Regalo</TableHead>
                <TableHead className="text-right">Monto Recaudado</TableHead>
                <TableHead className="hidden md:table-cell text-right">Progreso</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topGifts.map((gift) => (
                <TableRow key={gift.id}>
                  <TableCell>
                    <div className="font-medium">{gift.title}</div>
                    <div className="text-sm text-muted-foreground">{gift.category}</div>
                  </TableCell>
                  <TableCell className="text-right font-semibold">{formatCurrency(gift.amountRaised, 'ARS')}</TableCell>
                  <TableCell className="hidden md:table-cell text-right">
                    <div className="flex flex-col items-end">
                       <span className="text-xs text-muted-foreground mb-1">{formatCurrency(gift.amountRaised, 'ARS')} de {formatCurrency(gift.targetAmount, 'ARS')}</span>
                       <Progress value={(gift.amountRaised / gift.targetAmount) * 100} className="w-24 h-2" />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
