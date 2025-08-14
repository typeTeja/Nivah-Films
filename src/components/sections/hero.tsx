import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative h-[calc(100vh-3.5rem)] w-full flex items-center justify-center text-white">
      <Image
        src="https://placehold.co/1920x1080/0b172e/0b172e.png"
        alt="Cinematic background"
        data-ai-hint="dark film abstract"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-headline leading-tight">
          Crafting Cinematic Stories
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
          We are Nivah Films, a full-service ad agency dedicated to creating visually stunning and emotionally compelling video content.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="#portfolio">Our Work</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
