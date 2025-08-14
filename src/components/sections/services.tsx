'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, FileText, Music, Video } from 'lucide-react';

const services = [
  {
    icon: <Video className="w-10 h-10 mb-4 text-primary" />,
    title: 'Ad Films',
    description: 'High-impact advertising films that capture attention and drive results.',
  },
  {
    icon: <Building className="w-10 h-10 mb-4 text-primary" />,
    title: 'Corporate Films',
    description: 'Professional corporate videos for branding, training, and communication.',
  },
  {
    icon: <Music className="w-10 h-10 mb-4 text-primary" />,
    title: 'Music Videos',
    description: 'Creative and visually striking music videos that bring your sound to life.',
  },
  {
    icon: <FileText className="w-10 h-10 mb-4 text-primary" />,
    title: 'Documentaries',
    description: 'Compelling documentary filmmaking that tells powerful and engaging stories.',
  },
];

export function Services() {
  const cardVariants = {
    initial: { y: 20, opacity: 0 },
    animate: (index: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center font-headline">Our Services</h2>
        <p className="mt-4 mb-12 max-w-2xl mx-auto text-center text-lg text-muted-foreground">
          From concept to final cut, we offer a complete suite of video production services.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              custom={index}
              variants={cardVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
            >
              <Card className="h-full text-center bg-card/50 border-border/50 hover:border-primary/50 transition-colors duration-300">
                <CardHeader className="items-center">
                  {service.icon}
                  <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
