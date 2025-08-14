import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Portfolio } from "@/components/sections/portfolio";
import { Location } from "@/components/sections/location";
import { Contact } from "@/components/sections/contact";
import { ScrollAnimate } from "@/components/scroll-animate";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ScrollAnimate>
          <Services />
        </ScrollAnimate>
        <ScrollAnimate>
          <Portfolio />
        </ScrollAnimate>
        <ScrollAnimate>
          <Location />
        </ScrollAnimate>
        <ScrollAnimate>
          <Contact />
        </ScrollAnimate>
      </main>
      <Footer />
    </div>
  );
}
