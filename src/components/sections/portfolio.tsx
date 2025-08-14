'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';

const portfolioItems = [
  { id: 1, category: 'Ad Films', title: 'Project Alpha', image: 'https://placehold.co/600x400/0b172e/ffffff.png', hint: 'product commercial' },
  { id: 2, category: 'Corporate', title: 'Corporate Vision', image: 'https://placehold.co/600x400/0b172e/ffffff.png', hint: 'office meeting' },
  { id: 3, category: 'Music Videos', title: 'Rhythm & Flow', image: 'https://placehold.co/600x400/0b172e/ffffff.png', hint: 'band performance' },
  { id: 4, category: 'Ad Films', title: 'Brand Boost', image: 'https://placehold.co/600x400/0b172e/ffffff.png', hint: 'lifestyle product' },
  { id: 5, category: 'Corporate', title: 'Innovation Inc.', image: 'https://placehold.co/600x400/0b172e/ffffff.png', hint: 'tech presentation' },
  { id: 6, category: 'Music Videos', title: 'Midnight Melody', image: 'https://placehold.co/600x400/0b172e/ffffff.png', hint: 'solo artist' },
  { id: 7, category: 'Ad Films', title: 'Future Forward', image: 'https://placehold.co/600x400/0b172e/ffffff.png', hint: 'futuristic ad' },
  { id: 8, category: 'Corporate', title: 'Team Synergy', image: 'https://placehold.co/600x400/0b172e/ffffff.png', hint: 'team building' },
];

const categories = ['All', 'Ad Films', 'Corporate', 'Music Videos'];

export function Portfolio() {
  const [activeTab, setActiveTab] = useState('All');
  const filteredItems = activeTab === 'All' ? portfolioItems : portfolioItems.filter(item => item.category === activeTab);

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-card/20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center font-headline">Our Work</h2>
        <p className="mt-4 mb-12 max-w-2xl mx-auto text-center text-lg text-muted-foreground">
          A selection of our projects that showcase our passion for visual storytelling.
        </p>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex flex-col items-center">
          <TabsList className="mb-10">
            {categories.map(category => (
              <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
          </TabsList>
          <div className="w-full">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                >
                  <Card className="overflow-hidden group">
                    <CardContent className="p-0">
                      <div className="relative aspect-video">
                        <Image
                          src={item.image}
                          alt={item.title}
                          data-ai-hint={item.hint}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors duration-300 flex items-end p-4">
                          <h3 className="text-lg font-bold text-white font-headline">{item.title}</h3>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
