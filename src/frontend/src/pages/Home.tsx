import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  CalendarDays,
  Car,
  ChevronRight,
  Clock,
  CreditCard,
  MapPin,
  Plane,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  { icon: Clock, label: "24/7 Corporate Cab Services" },
  { icon: MapPin, label: "GPS-Enabled Vehicles" },
  { icon: Users, label: "Experienced Drivers" },
  { icon: CreditCard, label: "Monthly Billing & Corporate Tie-ups" },
];

const services = [
  {
    icon: Car,
    title: "Corporate Cab Services",
    desc: "Dedicated cabs for daily corporate commutes with professional chauffeurs.",
  },
  {
    icon: Plane,
    title: "Airport Pickup/Drop",
    desc: "Timely airport transfers for executives and staff, any time of day.",
  },
  {
    icon: Users,
    title: "Staff Transportation",
    desc: "Organised crew & staff transfer with multi-seater fleets.",
  },
  {
    icon: CalendarDays,
    title: "Monthly Contract Cabs",
    desc: "Flexible monthly billing plans tailored for corporate requirements.",
  },
];

const fleetPreview = [
  {
    img: "/assets/generated/fleet-sedan.dim_600x400.jpg",
    name: "Sedan Cabs",
    desc: "Capacity 4+1 | AC",
  },
  {
    img: "/assets/generated/fleet-suv.dim_600x400.jpg",
    name: "SUV (Innova/Ertiga)",
    desc: "Capacity 6+1 | AC",
  },
  {
    img: "/assets/generated/fleet-van.dim_600x400.jpg",
    name: "Traveller Van",
    desc: "12-Seater | AC",
  },
];

const clients = [
  "Pepsico",
  "JBM",
  "RMP",
  "Bright Source",
  "TS Technocrats",
  "Agarwal Metals",
];

const galleryImages = [
  { src: "/assets/generated/hero-cab.dim_1400x700.jpg", alt: "Corporate hero" },
  { src: "/assets/generated/fleet-sedan.dim_600x400.jpg", alt: "Sedan fleet" },
  {
    src: "/assets/generated/service-airport.dim_600x400.jpg",
    alt: "Airport service",
  },
  {
    src: "/assets/generated/gallery-fleet.dim_800x600.jpg",
    alt: "Fleet gallery",
  },
];

const testimonials = [
  {
    name: "Ramesh Verma",
    company: "Pepsico India",
    text: "MTS Enterprises has been our go-to transport partner for over 3 years. Always punctual, professional, and hassle-free.",
  },
  {
    name: "Sunita Mehta",
    company: "TS Technocrats",
    text: "Their monthly billing model is perfect for us. The drivers are courteous and the vehicles are always clean and on time.",
  },
  {
    name: "Arjun Kapoor",
    company: "Bright Source",
    text: "Ketan Tour & Travels handled our entire corporate fleet requirement with great efficiency. Highly recommend for staff transport.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section
        className="relative min-h-[92vh] flex items-center"
        style={{
          background:
            "linear-gradient(to right, rgba(11,22,36,0.90) 0%, rgba(11,22,36,0.55) 100%), url('/assets/generated/hero-cab.dim_1400x700.jpg') center/cover no-repeat",
        }}
        data-ocid="home.section"
      >
        <div className="container mx-auto px-4 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-0.5 w-10 bg-gold inline-block" />
              <span className="text-gold text-xs font-bold uppercase tracking-widest">
                MTS Enterprises & Ketan Tour & Travels
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white uppercase leading-tight tracking-tight">
              Corporate Transport &amp; Cab Services{" "}
              <span className="text-gold">You Can Trust</span>
            </h1>
            <p className="mt-5 text-white/80 text-base md:text-lg leading-relaxed max-w-xl">
              Premium GPS-enabled vehicles, professional drivers, and seamless
              monthly billing for corporates across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" data-ocid="home.primary_button">
                <Button className="bg-gold hover:bg-gold-dark text-navy font-bold uppercase tracking-widest px-8 py-3 text-sm">
                  Book Now
                </Button>
              </Link>
              <Link to="/about" data-ocid="home.secondary_button">
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-navy font-bold uppercase tracking-widest px-8 py-3 text-sm bg-transparent"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats ribbon */}
        <div className="absolute bottom-0 left-0 right-0 bg-gold/95">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
              {[
                { val: "500+", label: "Corporate Clients" },
                { val: "24/7", label: "Service Available" },
                { val: "50+", label: "Fleet Vehicles" },
                { val: "10+", label: "Years Experience" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="py-4 px-4 text-center border-r border-navy/20 last:border-r-0"
                >
                  <p className="text-navy font-extrabold text-xl">{s.val}</p>
                  <p className="text-navy/80 text-xs font-medium uppercase tracking-wide">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KEY HIGHLIGHTS */}
      <section className="py-14 bg-secondary" data-ocid="home.section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-14 h-14 rounded-full bg-gold/15 flex items-center justify-center">
                  <h.icon size={24} className="text-gold" />
                </div>
                <p className="text-sm font-semibold text-foreground">
                  {h.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK INTRO */}
      <section className="py-16" data-ocid="home.section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              Who We Are
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground uppercase tracking-tight">
              Two Trusted Names in Corporate Transport
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "Ketan Tour & Travels",
                desc: "A trusted name in premium cab and chauffeur services. We provide sedans, SUVs, and luxury cars for corporate pick-up & drop, long-term contracts, and crew transfer services.",
                features: [
                  "Premium cars, cabs, sedans & SUVs",
                  "Corporate pick-up & drop",
                  "Long-term contracts",
                  "Crew & staff transfer services",
                ],
              },
              {
                name: "MTS Enterprises",
                desc: "Specialising in monthly corporate cab solutions and employee transportation. We operate heavy-duty vans and multi-seater vehicles trusted by India's leading companies.",
                features: [
                  "Monthly corporate cab solutions",
                  "Employee transportation",
                  "Heavy-duty vans & multi-seaters",
                  "Trusted by leading companies",
                ],
              },
            ].map((firm) => (
              <Card
                key={firm.name}
                className="shadow-card hover:shadow-card-hover transition-shadow"
              >
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-5">
                    <Car size={22} className="text-gold" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {firm.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {firm.desc}
                  </p>
                  <ul className="space-y-2">
                    {firm.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <Shield size={13} className="text-gold shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-16 bg-secondary" data-ocid="home.section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              What We Offer
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground uppercase tracking-tight">
              Our Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 h-full">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center mx-auto mb-4">
                      <s.icon size={22} className="text-navy" />
                    </div>
                    <h3 className="font-bold text-foreground text-sm mb-2 uppercase tracking-wide">
                      {s.title}
                    </h3>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {s.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/services" data-ocid="home.secondary_button">
              <Button
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-navy font-bold uppercase tracking-widest"
              >
                View All Services <ChevronRight size={15} className="ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FLEET PREVIEW */}
      <section className="py-16" data-ocid="home.section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              Vehicles
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground uppercase tracking-tight">
              Our Fleet
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fleetPreview.map((v, i) => (
              <motion.div
                key={v.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="shadow-card hover:shadow-card-hover transition-all overflow-hidden group">
                  <div className="overflow-hidden">
                    <img
                      src={v.img}
                      alt={v.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-bold text-foreground mb-1">{v.name}</h3>
                    <p className="text-muted-foreground text-sm">{v.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/fleet" data-ocid="home.secondary_button">
              <Button
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-navy font-bold uppercase tracking-widest"
              >
                View Full Fleet <ChevronRight size={15} className="ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CORPORATE CTA BANNER */}
      <section
        className="py-16 relative"
        style={{
          background: "linear-gradient(135deg, #0B1624 0%, #0E2236 100%)",
        }}
        data-ocid="home.section"
      >
        <div className="container mx-auto px-4 text-center">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
            For Businesses
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white uppercase mb-4">
            Partner with Us for Corporate Transport
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm leading-relaxed mb-8">
            Streamline your employee transport with monthly contracts, GPS
            tracking, and professional drivers.
          </p>
          <Link to="/corporate" data-ocid="home.primary_button">
            <Button className="bg-gold hover:bg-gold-dark text-navy font-bold uppercase tracking-widest px-8">
              Corporate Tie-Up <ChevronRight size={15} className="ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* CLIENT LOGOS */}
      <section className="py-14 bg-secondary" data-ocid="home.section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              Trusted By
            </p>
            <h2 className="text-xl font-extrabold text-foreground uppercase">
              Our Clients
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {clients.map((c) => (
              <div
                key={c}
                className="px-6 py-3 bg-white border-2 border-gold/30 hover:border-gold rounded-lg text-sm font-bold text-foreground uppercase tracking-wide transition-colors shadow-xs"
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-16" data-ocid="home.section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              Gallery
            </p>
            <h2 className="text-2xl font-extrabold text-foreground uppercase">
              Latest from Our Gallery
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div
                key={img.alt}
                className="overflow-hidden rounded-xl shadow-card group"
                data-ocid={`home.item.${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" data-ocid="home.secondary_button">
              <Button
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-navy font-bold uppercase tracking-widest"
              >
                View Gallery <ChevronRight size={15} className="ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-14 bg-secondary" data-ocid="home.section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              Testimonials
            </p>
            <h2 className="text-2xl font-extrabold text-foreground uppercase">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card
                key={t.name}
                className="shadow-card"
                data-ocid={`home.item.${i + 1}`}
              >
                <CardContent className="p-6">
                  <div className="flex mb-3">
                    {Array.from({ length: 5 }, (_, s) => (
                      <Star
                        key={`star-${t.name}-${s}`}
                        size={13}
                        className="text-gold fill-gold"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 italic">
                    "{t.text}"
                  </p>
                  <div>
                    <p className="font-bold text-foreground text-sm">
                      {t.name}
                    </p>
                    <p className="text-xs text-gold">{t.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
