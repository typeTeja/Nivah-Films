 
import ClientCarousel from "@/components/sections/ClientsCarousel";
export function Location() {
  return (
    <section id="location" className="py-20 lg:py-32  bg-[#040b18]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white font-headline">Our Clients</h2>
        <p className="mt-4 mb-12 max-w-2xl mx-auto text-center text-lg text-muted-foreground">
          {/* Our studio is where creativity happens. Visit us to discuss your next project. */}
        </p>
        {/* <div className="h-[500px] rounded-lg overflow-hidden border">
           <LocationMap />
        </div> */}
           {/* Carousel (Client Component) */}
        <ClientCarousel />
      </div>
    </section>
  )
}
