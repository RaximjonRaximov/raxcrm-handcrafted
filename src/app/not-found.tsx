import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-muted-foreground">404</h1>
      <p className="mt-4 text-lg text-muted-foreground">Sahifa topilmadi</p>
      <Link href="/" className="mt-6">
        <Button>Bosh sahifaga qaytish</Button>
      </Link>
    </div>
  );
}
