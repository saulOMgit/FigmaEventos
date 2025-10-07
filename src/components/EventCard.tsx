import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, MapPin, Users, Clock, Pencil, Trash2 } from 'lucide-react';
import { useAuth } from './AuthContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { useState } from 'react';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  capacity: number;
  attendees: number;
  organizerId: string;
  organizerName: string;
  attendeeIds: string[];
}

interface EventCardProps {
  event: Event;
  onJoinEvent: (eventId: string) => void;
  onLeaveEvent: (eventId: string) => void;
  onEditEvent?: (event: Event) => void;
  onDeleteEvent?: (eventId: string) => void;
}

export function EventCard({ event, onJoinEvent, onLeaveEvent, onEditEvent, onDeleteEvent }: EventCardProps) {
  const { user } = useAuth();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const isAttending = user ? event.attendeeIds.includes(user.id) : false;
  const isOrganizer = user?.id === event.organizerId;
  const isAdmin = user?.isAdmin || false;
  const canManage = isOrganizer || isAdmin;
  const isFull = event.attendees >= event.capacity;
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const handleDelete = () => {
    if (onDeleteEvent) {
      onDeleteEvent(event.id);
      setShowDeleteDialog(false);
    }
  };

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="line-clamp-1">{event.title}</CardTitle>
              <CardDescription className="mt-1">
                Organizado por {event.organizerName}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {isOrganizer && (
                <Badge variant="secondary">Tu evento</Badge>
              )}
              {isAdmin && !isOrganizer && (
                <Badge variant="outline">Admin</Badge>
              )}
            </div>
          </div>
        </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {event.description}
        </p>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-primary" />
            <span>
              {event.attendees}/{event.capacity} personas
            </span>
            {isFull && (
              <Badge variant="destructive" className="text-xs">Completo</Badge>
            )}
          </div>
        </div>
      </CardContent>
        <CardFooter className="flex gap-2">
          {!canManage && (
            <>
              {isAttending ? (
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => onLeaveEvent(event.id)}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  Cancelar Asistencia
                </Button>
              ) : (
                <Button 
                  className="w-full" 
                  onClick={() => onJoinEvent(event.id)}
                  disabled={isFull}
                >
                  <Users className="w-4 h-4 mr-2" />
                  {isFull ? 'Evento Completo' : 'Unirse al Evento'}
                </Button>
              )}
            </>
          )}
          {canManage && (
            <>
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => onEditEvent?.(event)}
              >
                <Pencil className="w-4 h-4 mr-2" />
                Editar
              </Button>
              <Button 
                variant="destructive" 
                className="flex-1"
                onClick={() => setShowDeleteDialog(true)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Eliminar
              </Button>
            </>
          )}
        </CardFooter>
      </Card>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El evento "{event.title}" será eliminado permanentemente.
              {event.attendees > 0 && (
                <span className="block mt-2">
                  Hay {event.attendees} persona{event.attendees !== 1 ? 's' : ''} apuntada{event.attendees !== 1 ? 's' : ''} a este evento.
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
