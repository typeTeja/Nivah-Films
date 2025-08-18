"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

const portfolioItems = [
  { id: 1, category: "Ad Films", title: "Project Alpha", videoId: "E5yBKOWMzZ0" },
  { id: 2, category: "Corporate", title: "Corporate Vision", videoId: "LFp_L6RHCqw" },
  { id: 3, category: "Music Videos", title: "Rhythm & Flow", videoId: "Bhdngr909Kk" },
  { id: 4, category: "Music Videos", title: "Rhythm & Flow", videoId: "tKpdgzUW0H4" },
  { id: 5, category: "Music Videos", title: "Rhythm & Flow", videoId: "xqUHTwAshac" },
  { id: 6, category: "Music Videos", title: "Rhythm & Flow", videoId: "WgwQfCZkf2E" },
  { id: 7, category: "Music Videos", title: "Rhythm & Flow", videoId: "nmntyaX9FQU" },
  { id: 8, category: "Music Videos", title: "Rhythm & Flow", videoId: "wjSWoPez17I" },
  { id: 9, category: "Music Videos", title: "Rhythm & Flow", videoId: "54QC8_3zdcI" },
  { id: 10, category: "Music Videos", title: "Rhythm & Flow", videoId: "hceigqEKmgw" },
  { id: 11, category: "Music Videos", title: "Rhythm & Flow", videoId: "9tOkx_uSAQo" },
  { id: 12, category: "Music Videos", title: "Rhythm & Flow", videoId: "8oLQv9NoMSI" },
  { id: 13, category: "Music Videos", title: "Rhythm & Flow", videoId: "AUcwoty-KMU" },
  { id: 14, category: "Music Videos", title: "Rhythm & Flow", videoId: "4lWBHBc6wfo" },
  { id: 15, category: "Music Videos", title: "Rhythm & Flow", videoId: "B_niwquXiGQ" },
  { id: 16, category: "Music Videos", title: "Rhythm & Flow", videoId: "jqTkqdt0Npg" },
  { id: 17, category: "Music Videos", title: "Rhythm & Flow", videoId: "dcWBFquWAFI" },
  { id: 18, category: "Music Videos", title: "Rhythm & Flow", videoId: "KgAWFjRDWak" },
  { id: 19, category: "Music Videos", title: "Rhythm & Flow", videoId: "1h34fFFgYFY" },
  { id: 20, category: "Music Videos", title: "Rhythm & Flow", videoId: "vuZpKWyUA9c" },
  { id: 21, category: "Music Videos", title: "Rhythm & Flow", videoId: "ZNh6iQhC3lk" },
  { id: 22, category: "Music Videos", title: "Rhythm & Flow", videoId: "vfzTFr0NuqU" },
  { id: 23, category: "Music Videos", title: "Rhythm & Flow", videoId: "g4eX51uAV4Q" },
  { id: 24, category: "Music Videos", title: "Rhythm & Flow", videoId: "coJuPLg2AmQ" },
  { id: 25, category: "Music Videos", title: "Rhythm & Flow", videoId: "lmtjTLzmovw" },
  { id: 26, category: "Music Videos", title: "Rhythm & Flow", videoId: "JOV5XBf49IA" },

  // Shorts (only show inside "Shorts" tab)
  { id: 27, category: "Shorts", title: "Quick Reel 1", videoId: "ukqYk1ID4ao" },
  { id: 28, category: "Shorts", title: "Quick Reel 2", videoId: "Loz9IuYyVDw" },
];

const categories = ["All", "Ad Films", "Corporate", "Music Videos", "Shorts"];

function PortfolioItem({ item, setActiveVideo }: any) {
  const [src, setSrc] = useState(
    `https://i.ytimg.com/vi/${item.videoId}/maxresdefault.jpg`
  );

  return (
    <Card className="overflow-hidden group">
      <CardContent className="p-0">
        <div
          className="relative w-full aspect-video cursor-pointer"
          onClick={() => setActiveVideo(item.videoId)}
        >
          <Image
            src={src}
            alt={item.title}
            fill
            unoptimized
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            onError={() => {
              if (src.includes("maxresdefault.jpg")) {
                setSrc(`https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`);
              } else {
                setSrc("/Images/defaultfallback.avif");
              }
            }}
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="text-white text-2xl hover:text-pink-500">▶</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Portfolio() {
  const [activeTab, setActiveTab] = useState("All");
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // Filtering Logic
  const filteredItems =
    activeTab === "All"
      ? portfolioItems.filter((item) => item.category !== "Shorts") // exclude Shorts from "All"
      : portfolioItems.filter((item) => item.category === activeTab);

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center font-headline">
          Our Work
        </h2>
        <p className="mt-4 mb-12 max-w-2xl mx-auto text-center text-lg text-muted-foreground">
          A selection of our projects that showcase our passion for visual storytelling.
        </p>
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full flex flex-col items-center"
        >
          <TabsList className="mb-10">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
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
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                >
                  <PortfolioItem item={item} setActiveVideo={setActiveVideo} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Tabs>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <div className="relative w-[90%] max-w-4xl aspect-video">
            <iframe
              className="w-full h-full rounded-xl"
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&mute=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="autoplay; fullscreen; encrypted-media"
              allowFullScreen
            />
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute -top-10 right-0 text-white text-3xl"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
