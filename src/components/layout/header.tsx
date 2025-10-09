'use client';

import Link from 'next/link';
import { Logo } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check for login status on component mount and updates
    const checkLoginStatus = () => {
      const userLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
      setIsLoggedIn(userLoggedIn);
    };
    checkLoginStatus();

    // Listen for storage changes to update UI across tabs
    window.addEventListener('storage', checkLoginStatus);
    
    // Custom event to handle router pushes that change auth state
    const handleRouteChange = () => {
      setTimeout(checkLoginStatus, 100);
    };
    
    window.addEventListener('popstate', handleRouteChange);
    
    const originalPushState = history.pushState;
    history.pushState = function() {
        originalPushState.apply(this, arguments as any);
        window.dispatchEvent(new Event('pushstate'));
    };
    window.addEventListener('pushstate', handleRouteChange);


    return () => {
      window.removeEventListener('storage', checkLoginStatus);
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('pushstate', handleRouteChange);
      history.pushState = originalPushState;
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    setIsLoggedIn(false);
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="flex items-center space-x-2">
            <Logo className="h-6 w-auto text-primary" />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center space-x-2">
            {isLoggedIn ? (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/dashboard">Mi Panel</Link>
                </Button>
                <Button onClick={handleLogout}>Salir</Button>
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/login">Ingresar</Link>
                </Button>
                <Button asChild>
                  <Link href="/registro">Crear mi lista</Link>
                </Button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
