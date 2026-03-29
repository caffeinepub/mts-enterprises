import { X, ZoomIn } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import PageHero from "../components/PageHero";

const images = [
  {
    src: "/assets/generated/hero-cab.dim_1400x700.jpg",
    alt: "Corporate cab hero",
    span: "col-span-2",
  },
  {
    src: "/assets/generated/fleet-sedan.dim_600x400.jpg",
    alt: "Sedan cab",
    span: "",
  },
  {
    src: "/assets/generated/fleet-suv.dim_600x400.jpg",
    alt: "SUV fleet",
    span: "",
  },
  {
    src: "/assets/generated/fleet-van.dim_600x400.jpg",
    alt: "Traveller van",
    span: "",
  },
  {
    src: "/assets/generated/fleet-luxury.dim_600x400.jpg",
    alt: "Luxury car",
    span: "",
  },
  {
    src: "/assets/generated/fleet-bus.dim_600x400.jpg",
    alt: "Fleet bus",
    span: "col-span-2",
  },
  {
    src: "/assets/generated/service-airport.dim_600x400.jpg",
    alt: "Airport service",
    span: "",
  },
  {
    src: "/assets/generated/gallery-fleet.dim_800x600.jpg",
    alt: "Fleet gallery",
    span: "",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div>
      <PageHero
        title="Gallery"
        subtitle="A look at our premium fleet, professional drivers, and the corporate transport experience we deliver."
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            data-ocid="gallery.section"
          >
            {images.map((img, i) => (
              <motion.div
                key={img.alt}
                className={`relative overflow-hidden rounded-xl cursor-pointer group shadow-card ${img.span}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.07, duration: 0.4 }}
                onClick={() => setSelected(img.src)}
                data-ocid={`gallery.item.${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-all flex items-center justify-center">
                  <ZoomIn
                    size={32}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            data-ocid="gallery.modal"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected}
                alt="Gallery"
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-9 h-9 bg-navy/70 text-white rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-colors"
                data-ocid="gallery.close_button"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
