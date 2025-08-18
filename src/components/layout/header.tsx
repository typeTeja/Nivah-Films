'use client';

import Link from 'next/link';
 
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/100"> 
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          
          <Image 
           src={`iImages/logo.png`}
           alt={"logo"} 
           width={100}
           height={100} 
           />
        </Link>
        <nav className="flex items-center gap-4 text-sm lg:gap-6 flex-1">
          <Link
            href="/#services"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Services
          </Link>
          <Link
            href="/#portfolio"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Portfolio
          </Link>
          <Link
            href="/#contact"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Contact
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
            <Button asChild>
                <Link href="/#contact">Contact Us</Link>
            </Button>
        </div>
      </div> 
    </header>
  );
}
