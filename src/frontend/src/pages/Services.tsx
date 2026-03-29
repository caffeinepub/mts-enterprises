import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  Briefcase,
  Bus,
  CalendarDays,
  Car,
  ChevronRight,
  MapPin,
  Plane,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import PageHero from "../components/PageHero";

const services = [
  {
    icon: Car,
    title: "Corporate Cab Services",
    desc: "Dedicated daily cabs for your corporate commute with professional, uniformed chauffeurs and GPS-tracked vehicles.",
    img: "/assets/generated/fleet-sedan.dim_600x400.jpg",
    tags: ["GPS Tracking", "Monthly Billing", "Professional Drivers"],
  },
  {
    icon: Plane,
    title: "Airport Pickup/Drop",
    desc: "Reliable and on-time airport transfers for executives, clients, and staff. We monitor flight schedules and adjust pick-up times accordingly.",
    img: "/assets/generated/service-airport.dim_600x400.jpg",
    tags: ["Flight Tracking", "24/7 Availability", "AC Vehicles"],
  },
  {
    icon: Users,
    title: "Staff Transportation",
    desc: "Organised, scheduled staff transport for IT parks, factories, and office campuses. Multi-seater vans and buses cover multiple pick-up points.",
    img: "/assets/generated/fleet-van.dim_600x400.jpg",
    tags: ["Multi-pickup Routes", "Attendance Tracking", "Bulk Capacity"],
  },
  {
    icon: CalendarDays,
    title: "Monthly Contract Cabs",
    desc: "Flexible monthly contracts tailored for corporates with recurring transport needs. One invoice, one point of contact, zero hassle.",
    img: "/assets/generated/fleet-suv.dim_600x400.jpg",
    tags: ["Flexible Plans", "Single Invoice", "Dedicated Support"],
  },
  {
    icon: MapPin,
    title: "Outstation Travel",
    desc: "Long-distance travel for corporate teams, delegations, and executive visits. Well-maintained vehicles with experienced outstation drivers.",
    img: "/assets/generated/fleet-luxury.dim_600x400.jpg",
    tags: ["Pan-India Coverage", "Night Driving", "Luxury Options"],
  },
  {
    icon: Bus,
    title: "Shuttle Services",
    desc: "Fixed-route shuttle services between offices, tech parks, and residential hubs. Ideal for IT companies and large campuses.",
    img: "/assets/generated/fleet-bus.dim_600x400.jpg",
    tags: ["Fixed Schedule", "High Capacity", "Cost Effective"],
  },
  {
    icon: Briefcase,
    title: "VIP / Business Travel",
    desc: "Luxury vehicles and white-glove service for senior executives, VIP guests, and board-level visitors. Absolute discretion guaranteed.",
    img: "/assets/generated/fleet-luxury.dim_600x400.jpg",
    tags: ["Luxury Vehicles", "Discreet Service", "Executive Class"],
  },
];

export default function Services() {
  return (
    <div>
      <PageHero
        title="Our Services"
        subtitle="From daily corporate cabs to VIP executive travel — we have a solution for every transport need."
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
                data-ocid={`services.item.${i + 1}`}
              >
                <Card className="shadow-card hover:shadow-card-hover transition-all overflow-hidden h-full flex flex-col">
                  <div className="overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="w-full h-44 object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6 flex flex-col flex-1">
                    <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center mb-4">
                      <s.icon size={20} className="text-navy" />
                    </div>
                    <h3 className="font-bold text-foreground text-base mb-2 uppercase tracking-wide">
                      {s.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                      {s.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-gold/10 text-gold text-xs font-semibold px-2 py-1 rounded-full border border-gold/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-14"
        style={{
          background: "linear-gradient(135deg, #0B1624 0%, #0E2236 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-white uppercase mb-4">
            Ready to Book a Service?
          </h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto text-sm">
            Contact us today or submit a corporate tie-up form to discuss your
            transport requirements.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" data-ocid="services.primary_button">
              <Button className="bg-gold hover:bg-gold-dark text-navy font-bold uppercase tracking-widest px-8">
                Contact Us <ChevronRight size={14} className="ml-1" />
              </Button>
            </Link>
            <Link to="/corporate" data-ocid="services.secondary_button">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-navy font-bold uppercase tracking-widest px-8 bg-transparent"
              >
                Corporate Tie-Up
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
