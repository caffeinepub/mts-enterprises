import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { Users, Wind } from "lucide-react";
import { motion } from "motion/react";
import PageHero from "../components/PageHero";

const vehicles = [
  {
    name: "Sedan Cabs",
    img: "/assets/generated/fleet-sedan.dim_600x400.jpg",
    capacity: "4+1",
    ac: true,
    desc: "Swift Dzire, Maruti Ciaz – ideal for daily corporate pick-up and drop, airport transfers, and executive travel.",
  },
  {
    name: "SUV (Innova/Ertiga)",
    img: "/assets/generated/fleet-suv.dim_600x400.jpg",
    capacity: "6+1",
    ac: true,
    desc: "Toyota Innova & Maruti Ertiga – comfortable for team travel, outstation trips, and group corporate transfers.",
  },
  {
    name: "Traveller Van",
    img: "/assets/generated/fleet-van.dim_600x400.jpg",
    capacity: "12-Seater",
    ac: true,
    desc: "Force Traveller – perfect for medium-size staff transport, shuttle routes, and industrial crew movement.",
  },
  {
    name: "Luxury Cars",
    img: "/assets/generated/fleet-luxury.dim_600x400.jpg",
    capacity: "4+1",
    ac: true,
    desc: "Toyota Camry & premium sedans – for VIP guests, board-level executives, and high-end business travel.",
  },
  {
    name: "17-Seater Bus",
    img: "/assets/generated/fleet-bus.dim_600x400.jpg",
    capacity: "17-Seater",
    ac: true,
    desc: "Mini-bus for IT park shuttles, campus transport, and medium-scale staff movement.",
  },
  {
    name: "26-Seater Bus",
    img: "/assets/generated/fleet-bus.dim_600x400.jpg",
    capacity: "26-Seater",
    ac: false,
    desc: "Mid-size bus ideal for factory staff, schools, and event group transfers. AC/Non-AC options available.",
  },
  {
    name: "32-Seater Bus",
    img: "/assets/generated/fleet-bus.dim_600x400.jpg",
    capacity: "32-Seater",
    ac: false,
    desc: "Full-size bus for large corporate groups, industrial workforce movement, and outstation journeys.",
  },
];

export default function Fleet() {
  return (
    <div>
      <PageHero
        title="Our Fleet"
        subtitle="From executive sedans to 32-seater buses — every vehicle GPS-tracked, maintained, and road-ready."
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((v, i) => (
              <motion.div
                key={v.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
                data-ocid={`fleet.item.${i + 1}`}
              >
                <Card className="shadow-card hover:shadow-card-hover transition-all overflow-hidden group h-full flex flex-col">
                  <div className="relative overflow-hidden">
                    <img
                      src={v.img}
                      alt={v.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                      <Badge className="bg-navy text-white text-xs font-bold">
                        <Users size={10} className="mr-1" />
                        {v.capacity}
                      </Badge>
                      <Badge
                        className={`text-xs font-bold ${
                          v.ac
                            ? "bg-gold text-navy"
                            : "bg-white text-navy border border-border"
                        }`}
                      >
                        <Wind size={10} className="mr-1" />
                        {v.ac ? "AC" : "Non-AC"}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-foreground text-base mb-2 uppercase">
                      {v.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">
                      {v.desc}
                    </p>
                    <Link
                      to="/contact"
                      data-ocid={`fleet.primary_button.${i + 1}`}
                    >
                      <Button className="w-full bg-gold hover:bg-gold-dark text-navy font-bold text-xs uppercase tracking-widest">
                        Book Now
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
