import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { Couple } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, MapPin } from 'lucide-react';

export default function EventsTab({ couple }: { couple: Couple }) {
  const events = Object.values(couple.events).filter(event => event.published);

  if (events.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <h3 className="text-2xl font-headline">Nuestros Eventos</h3>
        <p>Pronto compartiremos los detalles de la celebración. ¡Gracias por tu paciencia!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-4xl font-headline text-center mb-10">Agenda de la Boda</h2>
      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {events.map((event, index) => {
          const eventDate = new Date(event.datetime);
          return (
            <Card key={index} className="overflow-hidden">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">{event.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start">
                  <Calendar className="h-5 w-5 mr-3 mt-1 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">{format(eventDate, "eeee, d 'de' MMMM 'de' yyyy", { locale: es })}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-5 w-5 mr-3 mt-1 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">{format(eventDate, "HH:mm 'hs.'", { locale: es })}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 mr-3 mt-1 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">Dirección</p>
                    <p className="text-muted-foreground">{event.addressText}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
