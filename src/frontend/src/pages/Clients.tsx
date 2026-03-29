import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";
import PageHero from "../components/PageHero";

const clients = [
  {
    name: "Pepsico",
    sector: "FMCG & Beverages",
    desc: "Trusted MTS Enterprises for daily staff transport across multiple plant locations.",
  },
  {
    name: "JBM",
    sector: "Auto Components",
    desc: "Monthly fleet contracts for factory worker transportation across NCR region.",
  },
  {
    name: "RMP",
    sector: "Manufacturing",
    desc: "Comprehensive crew transport and outstation travel management.",
  },
  {
    name: "Bright Source",
    sector: "Technology",
    desc: "IT staff pickup-drop and airport transfer services on monthly account.",
  },
  {
    name: "TS Technocrats",
    sector: "IT & Engineering",
    desc: "Corporate cab accounts with monthly billing for 50+ employees.",
  },
  {
    name: "Agarwal Metals",
    sector: "Steel & Metals",
    desc: "Heavy-duty van and bus services for plant staff movement and executive travel.",
  },
];

const testimonials = [
  {
    name: "Rajiv Kumar",
    role: "Transport Manager, Pepsico India",
    text: "MTS Enterprises transformed our employee transport. Punctual, professional, and the monthly billing is a huge operational convenience.",
    rating: 5,
  },
  {
    name: "Anita Joshi",
    role: "HR Head, TS Technocrats",
    text: "We've been with Ketan Tour & Travels for 4 years. Their dedication to on-time service and driver professionalism is unmatched.",
    rating: 5,
  },
  {
    name: "Suresh Yadav",
    role: "Admin Manager, Bright Source",
    text: "From airport transfers to daily office cabs — they handle everything seamlessly. The GPS tracking gives us real-time visibility.",
    rating: 5,
  },
];

export default function Clients() {
  return (
    <div>
      <PageHero
        title="Our Clients"
        subtitle="Trusted by India's leading companies for reliable, professional, and cost-effective corporate transport."
      />

      <section className="py-14 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
            Our Partners
          </p>
          <h2 className="text-2xl font-extrabold text-foreground uppercase mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm leading-relaxed">
            Over the years, MTS Enterprises and Ketan Tour & Travels have built
            long-term partnerships with corporates across manufacturing, FMCG,
            IT, and engineering sectors.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
                data-ocid={`clients.item.${i + 1}`}
              >
                <Card className="shadow-card hover:shadow-card-hover hover:border-gold transition-all border-2">
                  <CardContent className="p-8">
                    <div className="px-5 py-3 bg-gold/10 border-2 border-gold/30 rounded-lg inline-block mb-4">
                      <p className="text-gold font-extrabold text-xl uppercase tracking-wide">
                        {c.name}
                      </p>
                    </div>
                    <p className="text-xs text-gold font-semibold uppercase tracking-wide mb-2">
                      {c.sector}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {c.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              Reviews
            </p>
            <h2 className="text-2xl font-extrabold text-foreground uppercase">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                data-ocid={`clients.item.${i + 1}`}
              >
                <Card className="shadow-card h-full">
                  <CardContent className="p-6">
                    <Quote size={28} className="text-gold/40 mb-3" />
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5 italic">
                      {t.text}
                    </p>
                    <div className="flex mb-3">
                      {Array.from({ length: t.rating }, (_, s) => (
                        <Star
                          key={`star-${t.name}-${s}`}
                          size={13}
                          className="text-gold fill-gold"
                        />
                      ))}
                    </div>
                    <p className="font-bold text-foreground text-sm">
                      {t.name}
                    </p>
                    <p className="text-xs text-gold">{t.role}</p>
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
