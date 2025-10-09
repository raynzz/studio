import { Logo } from '@/components/icons/logo';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-center gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
          <Logo className="h-6 w-auto text-muted-foreground" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} A-Listate. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
