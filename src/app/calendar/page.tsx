import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getUpcomingEvents } from '@/lib/data';
import { createEvent, deleteEvent } from '@/lib/actions';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import { formatDateTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function CalendarPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const events = await getUpcomingEvents(20);

  return (
    <div>
      <PageHeader title="Kalendar" description="Tadbirlar va uchrashuvlar" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Yangi tadbir</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createEvent} className="space-y-4">
              <div>
                <Label htmlFor="title">Sarlavha</Label>
                <Input id="title" name="title" required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="start">Boshlanish</Label>
                  <Input id="start" name="start" type="datetime-local" required />
                </div>
                <div>
                  <Label htmlFor="end">Tugash</Label>
                  <Input id="end" name="end" type="datetime-local" required />
                </div>
              </div>
              <div>
                <Label htmlFor="location">Joy</Label>
                <Input id="location" name="location" />
              </div>
              <div>
                <Label htmlFor="description">Tavsif</Label>
                <Textarea id="description" name="description" rows={3} />
              </div>
              <Button type="submit">Qo‘shish</Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Kelgusi tadbirlar</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {events.map((event) => (
                <li key={event.id} className="flex items-start justify-between rounded-md border p-4">
                  <div>
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-muted-foreground">{formatDateTime(event.start)}</p>
                    {event.location && <p className="text-xs text-muted-foreground">{event.location}</p>}
                  </div>
                  <form action={deleteEvent.bind(null, event.id)}>
                    <Button type="submit" variant="danger" size="sm">O‘chirish</Button>
                  </form>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
