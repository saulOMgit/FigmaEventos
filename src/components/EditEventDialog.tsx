import { useEffect } from 'react';
import { useForm } from 'react-hook-form@7.55.0';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';
import { Event } from './EventCard';

interface EditEventDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEditEvent: (eventId: string, event: {
    title: string;
    description: string;
    date: string;
    location: string;
    capacity: number;
  }) => void;
  event: Event | null;
}

interface FormValues {
  title: string;
  description: string;
  date: string;
  location: string;
  capacity: string;
}

export function EditEventDialog({ open, onOpenChange, onEditEvent, event }: EditEventDialogProps) {
  const form = useForm<FormValues>({
    defaultValues: {
      title: '',
      description: '',
      date: '',
      location: '',
      capacity: '',
    },
  });

  // Update form when event changes
  useEffect(() => {
    if (event) {
      form.reset({
        title: event.title,
        description: event.description,
        date: event.date,
        location: event.location,
        capacity: event.capacity.toString(),
      });
    }
  }, [event, form]);

  const validateDate = (dateString: string) => {
    if (!dateString) return 'La fecha es obligatoria';
    
    const selectedDate = new Date(dateString + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      return 'La fecha no puede estar en el pasado';
    }
    
    return true;
  };

  const onSubmit = (data: FormValues) => {
    if (!event) return;
    
    onEditEvent(event.id, {
      ...data,
      capacity: parseInt(data.capacity) || 0,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Editar Evento</DialogTitle>
          <DialogDescription>
            Modifica los detalles de tu evento
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              rules={{ required: 'El título es obligatorio' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título del Evento</FormLabel>
                  <FormControl>
                    <Input placeholder="Concierto de Jazz" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="description"
              rules={{ required: 'La descripción es obligatoria' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe tu evento..." 
                      rows={3}
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                rules={{ 
                  required: 'La fecha es obligatoria',
                  validate: validateDate 
                }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fecha</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="capacity"
                rules={{ 
                  required: 'La capacidad es obligatoria',
                  min: { value: 1, message: 'La capacidad debe ser al menos 1' }
                }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Capacidad</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="100"
                        min="1"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="location"
              rules={{ required: 'La ubicación es obligatoria' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ubicación</FormLabel>
                  <FormControl>
                    <Input placeholder="Centro Cultural, Gijón" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button type="submit">Guardar Cambios</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}