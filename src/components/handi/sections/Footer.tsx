import { Logo } from "../Logo";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-3 px-5 py-10 text-center sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:px-8 sm:text-left">
        <Logo className="mx-auto h-6 sm:mx-0" />
        <p className="text-sm text-muted-foreground sm:text-right">
          Handi: O cérebro da sua clínica
        </p>
      </div>
    </footer>
  );
}
