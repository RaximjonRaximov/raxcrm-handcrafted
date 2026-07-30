export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary" />
      <p className="mt-3 text-sm text-muted-foreground">Yuklanmoqda...</p>
    </div>
  );
}
