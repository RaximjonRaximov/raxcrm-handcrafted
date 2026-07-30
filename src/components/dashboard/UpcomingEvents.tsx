import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { formatDateTime } from '@/lib/utils';

interface EventItem {
  id: string;
  title: string;
  start: Date;
  location: string | null;
  createdBy: { name: string | null } | null;
}

export function UpcomingEvents({ events }: { events: EventItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Kelgusi tadbirlar</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {events.map((e) => (
            <li key={e.id} className="rounded-md border border-border p-3">
              <p className="font-medium">{e.title}</p>
              <p className="text-sm text-muted-foreground">{formatDateTime(e.start)}</p>
              {e.location && <p className="text-xs text-muted-foreground">Joy: {e.location}</p>}
              <p className="text-xs text-muted-foreground">Yaratdi: {e.createdBy?.name || '—'}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
