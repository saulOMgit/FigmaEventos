import { useState } from 'react';
import { useAuth } from './AuthContext';
import { EventCard, Event } from './EventCard';
import { CreateEventDialog } from './CreateEventDialog';
import { EditEventDialog } from './EditEventDialog';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Plus, Calendar } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Concierto de Jazz en el Puerto',
    description: 'Disfruta de una velada de jazz con vistas al mar. Artistas locales e internacionales.',
    date: '2025-11-15',
    location: 'Puerto Deportivo de Gijón',
    capacity: 150,
    attendees: 87,
    organizerId: '2',
    organizerName: 'María González',
    attendeeIds: [],
  },
  {
    id: '2',
    title: 'Maratón de Gijón 2025',
    description: 'Carrera anual por las calles de Gijón. Incluye categorías de 5K, 10K y maratón completa.',
    date: '2025-11-20',
    location: 'Plaza Mayor - Salida',
    capacity: 500,
    attendees: 423,
    organizerId: '3',
    organizerName: 'Club Atletismo Asturias',
    attendeeIds: [],
  },
  {
    id: '3',
    title: 'Festival de Gastronomía Asturiana',
    description: 'Degustación de productos locales, sidra y platos típicos de la región.',
    date: '2025-10-25',
    location: 'Parque de Begoña',
    capacity: 300,
    attendees: 156,
    organizerId: '4',
    organizerName: 'Asociación de Restaurantes',
    attendeeIds: [],
  },
  {
    id: '4',
    title: 'Taller de Fotografía Urbana',
    description: 'Aprende técnicas de fotografía urbana mientras exploramos los rincones más bonitos de Gijón.',
    date: '2025-10-30',
    location: 'Centro Cultural Antiguo Instituto',
    capacity: 20,
    attendees: 20,
    organizerId: '5',
    organizerName: 'Foto Club Gijón',
    attendeeIds: [],
  },
  {
    id: '5',
    title: 'Mercadillo Vintage y Artesanía',
    description: 'Encuentra tesoros únicos, ropa vintage y artesanía local.',
    date: '2025-11-08',
    location: 'Plaza del Parchís',
    capacity: 200,
    attendees: 98,
    organizerId: '6',
    organizerName: 'Colectivo Artesano',
    attendeeIds: [],
  },
];

export function EventsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<Event | null>(null);

  const handleCreateEvent = (newEvent: {
    title: string;
    description: string;
    date: string;
    location: string;
    capacity: number;
  }) => {
    if (!user) return;

    const event: Event = {
      id: Date.now().toString(),
      ...newEvent,
      attendees: 0,
      organizerId: user.id,
      organizerName: user.name,
      attendeeIds: [],
    };

    setEvents([event, ...events]);
    toast.success('Evento creado con éxito');
  };

  const handleEditEvent = (eventId: string, updatedData: {
    title: string;
    description: string;
    date: string;
    location: string;
    capacity: number;
  }) => {
    setEvents(events.map(event => {
      if (event.id === eventId) {
        return {
          ...event,
          ...updatedData,
        };
      }
      return event;
    }));
    toast.success('Evento actualizado con éxito');
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter(event => event.id !== eventId));
    toast.success('Evento eliminado con éxito');
  };

  const handleOpenEditDialog = (event: Event) => {
    setEventToEdit(event);
    setIsEditDialogOpen(true);
  };

  const handleJoinEvent = (eventId: string) => {
    if (!user) return;

    setEvents(events.map(event => {
      if (event.id === eventId && !event.attendeeIds.includes(user.id)) {
        return {
          ...event,
          attendees: event.attendees + 1,
          attendeeIds: [...event.attendeeIds, user.id],
        };
      }
      return event;
    }));
  };

  const handleLeaveEvent = (eventId: string) => {
    if (!user) return;

    setEvents(events.map(event => {
      if (event.id === eventId && event.attendeeIds.includes(user.id)) {
        return {
          ...event,
          attendees: event.attendees - 1,
          attendeeIds: event.attendeeIds.filter(id => id !== user.id),
        };
      }
      return event;
    }));
  };

  const myEvents = events.filter(event => event.organizerId === user?.id);
  const attendingEvents = events.filter(event => user && event.attendeeIds.includes(user.id));
  const availableEvents = events.filter(event => event.organizerId !== user?.id);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="flex items-center gap-2">
              <Calendar className="w-6 h-6 text-primary" />
              Eventos en Gijón
            </h1>
            <p className="text-muted-foreground mt-1">
              Descubre y participa en eventos locales
            </p>
          </div>
          <Button onClick={() => setIsCreateDialogOpen(true)} size="lg">
            <Plus className="w-4 h-4 mr-2" />
            Crear Evento
          </Button>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6 w-full sm:w-auto">
            <TabsTrigger value="all" className="flex-1 sm:flex-initial">
              Todos ({events.length})
            </TabsTrigger>
            <TabsTrigger value="attending" className="flex-1 sm:flex-initial">
              Mis Asistencias ({attendingEvents.length})
            </TabsTrigger>
            <TabsTrigger value="organized" className="flex-1 sm:flex-initial">
              Organizados ({myEvents.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0">
            {availableEvents.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No hay eventos disponibles</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableEvents.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onJoinEvent={handleJoinEvent}
                    onLeaveEvent={handleLeaveEvent}
                    onEditEvent={handleOpenEditDialog}
                    onDeleteEvent={handleDeleteEvent}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="attending" className="mt-0">
            {attendingEvents.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No te has unido a ningún evento todavía</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {attendingEvents.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onJoinEvent={handleJoinEvent}
                    onLeaveEvent={handleLeaveEvent}
                    onEditEvent={handleOpenEditDialog}
                    onDeleteEvent={handleDeleteEvent}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="organized" className="mt-0">
            {myEvents.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No has creado ningún evento todavía</p>
                <Button 
                  onClick={() => setIsCreateDialogOpen(true)} 
                  className="mt-4"
                  variant="outline"
                >
                  Crear tu Primer Evento
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myEvents.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onJoinEvent={handleJoinEvent}
                    onLeaveEvent={handleLeaveEvent}
                    onEditEvent={handleOpenEditDialog}
                    onDeleteEvent={handleDeleteEvent}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <CreateEventDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onCreateEvent={handleCreateEvent}
      />
      
      <EditEventDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onEditEvent={handleEditEvent}
        event={eventToEdit}
      />
    </div>
  );
}
