import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Hero() {
  return (
  
     <section className="relative w-screen h-screen flex items-center justify-center text-white overflow-hidden">
      {/* Fullscreen YouTube Video */}
      <div className="absolute inset-0 w-screen h-screen">
        {/* <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/jqTkqdt0Npg?si=mZuz3StDG26ffmvD&autoplay=1&mute=1&loop=1&playlist=B_niwquXiGQ&controls=0&modestbranding=1&rel=0"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe> */}
        <video src="/images/promo.mp4" autoPlay loop muted></video>
      </div>

      {/* Dark Overlay for readability https://www.youtube.com/embed/jqTkqdt0Npg?si=mZuz3StDG26ffmvD&autoplay=1&mute=1&loop=1&playlist=jqTkqdt0Npg&controls=0&modestbranding=1&rel=0*/}
      <div className="absolute inset-0 bg-black/70" />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-headline leading-tight">
          Crafting Cinematic Stories
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-200">
          We are Nivah Films, a full-service ad agency dedicated to creating visually stunning and emotionally compelling video content.
        </p>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <Button size="lg" asChild>
            <Link href="#portfolio">Our Work</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
