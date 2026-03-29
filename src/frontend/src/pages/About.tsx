import { Card, CardContent } from "@/components/ui/card";
import { Car, CheckCircle, Eye, Target } from "lucide-react";
import { motion } from "motion/react";
import PageHero from "../components/PageHero";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function About() {
  return (
    <div>
      <PageHero
        title="About Us"
        subtitle="Learn about MTS Enterprises and Ketan Tour & Travels — two names built on trust, reliability, and professional transport."
      />

      {/* WHO WE ARE */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              Our Story
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground uppercase">
              Who We Are
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "Ketan Tour & Travels",
                intro:
                  "Founded with a vision to provide premium travel experiences for corporate clients, Ketan Tour & Travels has grown into a full-service cab and chauffeur company. We specialise in executive travel, long-term corporate contracts, and crew transfer services.",
                features: [
                  "Premium cars, cabs, sedans & SUVs",
                  "Corporate pick-up & drop services",
                  "Long-term contract arrangements",
                  "Crew & staff transfer services",
                  "Professional, uniformed drivers",
                  "Real-time GPS tracking",
                ],
              },
              {
                name: "MTS Enterprises",
                intro:
                  "MTS Enterprises is the fleet-management arm of the group, focussed on monthly corporate cab solutions and employee transportation. With heavy-duty vans and multi-seater buses, we serve some of India's most respected corporates.",
                features: [
                  "Monthly corporate cab solutions",
                  "Employee & staff transportation",
                  "Heavy-duty vans & multi-seaters",
                  "Trusted by leading companies",
                  "Flexible routing & scheduling",
                  "Transparent monthly billing",
                ],
              },
            ].map((firm, i) => (
              <motion.div
                key={firm.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="shadow-card h-full">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-5">
                      <Car size={26} className="text-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {firm.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                      {firm.intro}
                    </p>
                    <ul className="space-y-2">
                      {firm.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <CheckCircle
                            size={14}
                            className="text-gold shrink-0"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              Our Purpose
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground uppercase">
              Mission & Vision
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Target,
                title: "Our Mission",
                text: "To deliver safe, reliable, and punctual transport services that help corporate clients focus on their business, not their commute. We build long-term partnerships through consistent service excellence, transparent pricing, and genuine care for every passenger.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                text: "To become India's most trusted corporate transport partner by expanding our GPS-enabled fleet, embracing modern scheduling technology, and setting the standard for professional driver conduct and passenger safety across all service categories.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="shadow-card">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center mx-auto mb-5">
                      <item.icon size={28} className="text-navy" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3 uppercase">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.text}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              Core Values
            </p>
            <h2 className="text-2xl font-extrabold text-foreground uppercase">
              What Drives Us
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                title: "Safety First",
                desc: "All vehicles are regularly inspected and GPS-monitored.",
              },
              {
                title: "Punctuality",
                desc: "We understand the value of your time and deliver on every schedule.",
              },
              {
                title: "Professionalism",
                desc: "Uniformed, trained, and courteous drivers at every booking.",
              },
              {
                title: "Transparency",
                desc: "Clear pricing, monthly invoices, no hidden charges.",
              },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className="p-6 text-center border border-border rounded-xl hover:border-gold hover:shadow-card transition-all">
                  <div className="w-2 h-2 rounded-full bg-gold mx-auto mb-4" />
                  <h4 className="font-bold text-foreground text-sm mb-2 uppercase">
                    {v.title}
                  </h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
