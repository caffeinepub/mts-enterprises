import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  Clock,
  Coins,
  Loader2,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import PageHero from "../components/PageHero";
import { useActor } from "../hooks/useActor";

const whyUs = [
  {
    icon: Shield,
    title: "Safety",
    desc: "GPS-tracked vehicles, background-verified drivers, and regular vehicle maintenance.",
  },
  {
    icon: Clock,
    title: "Reliability",
    desc: "On-time pickups guaranteed with 24/7 operational support and dedicated account managers.",
  },
  {
    icon: Coins,
    title: "Cost-Effective",
    desc: "Competitive monthly rates with transparent billing and no hidden charges.",
  },
  {
    icon: Star,
    title: "Experience",
    desc: "10+ years serving India's top corporates across multiple cities.",
  },
  {
    icon: Users,
    title: "Professional Drivers",
    desc: "Uniformed, trained, and background-checked chauffeurs for every booking.",
  },
];

interface FormState {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  monthlyCabReq: string;
  pickupLocations: string;
}

export default function Corporate() {
  const { actor } = useActor();
  const [form, setForm] = useState<FormState>({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    monthlyCabReq: "",
    pickupLocations: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Not connected. Please try again.");
      return;
    }
    setLoading(true);
    try {
      await actor.submitCorporateInquiry({
        companyName: form.companyName,
        contactName: form.contactName,
        email: form.email,
        phone: form.phone,
        monthlyCabReq: BigInt(Number.parseInt(form.monthlyCabReq) || 0),
        pickupLocations: form.pickupLocations
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setSuccess(true);
      toast.success("Inquiry submitted! We'll contact you within 24 hours.");
      setForm({
        companyName: "",
        contactName: "",
        email: "",
        phone: "",
        monthlyCabReq: "",
        pickupLocations: "",
      });
    } catch {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHero
        title="Corporate Tie-Up"
        subtitle="Partner with MTS Enterprises for seamless employee transport, monthly contracts, and dedicated fleet management."
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* FORM */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-card">
                <CardContent className="p-8">
                  <h2 className="text-xl font-extrabold text-foreground uppercase mb-1">
                    Open a Corporate Account
                  </h2>
                  <p className="text-muted-foreground text-sm mb-6">
                    Fill in your details and we'll get back to you within 24
                    hours.
                  </p>

                  {success ? (
                    <div
                      className="text-center py-10"
                      data-ocid="corporate.success_state"
                    >
                      <CheckCircle
                        size={56}
                        className="text-gold mx-auto mb-4"
                      />
                      <h3 className="font-bold text-foreground text-lg mb-2">
                        Inquiry Received!
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        Our team will reach out within 24 hours to discuss your
                        transport requirements.
                      </p>
                      <Button
                        className="mt-6 bg-gold hover:bg-gold-dark text-navy font-bold"
                        onClick={() => setSuccess(false)}
                      >
                        Submit Another
                      </Button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="space-y-4"
                      data-ocid="corporate.modal"
                    >
                      <div>
                        <Label
                          htmlFor="companyName"
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          Company Name *
                        </Label>
                        <Input
                          id="companyName"
                          name="companyName"
                          value={form.companyName}
                          onChange={handleChange}
                          required
                          placeholder="e.g. Acme Corporation"
                          className="mt-1"
                          data-ocid="corporate.input"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="contactName"
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          HR / Transport Manager Name *
                        </Label>
                        <Input
                          id="contactName"
                          name="contactName"
                          value={form.contactName}
                          onChange={handleChange}
                          required
                          placeholder="e.g. Priya Sharma"
                          className="mt-1"
                          data-ocid="corporate.input"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label
                            htmlFor="email"
                            className="text-xs font-semibold uppercase tracking-wide"
                          >
                            Email *
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="hr@company.com"
                            className="mt-1"
                            data-ocid="corporate.input"
                          />
                        </div>
                        <div>
                          <Label
                            htmlFor="phone"
                            className="text-xs font-semibold uppercase tracking-wide"
                          >
                            Contact Number *
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            required
                            placeholder="+91 98765 43210"
                            className="mt-1"
                            data-ocid="corporate.input"
                          />
                        </div>
                      </div>
                      <div>
                        <Label
                          htmlFor="monthlyCabReq"
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          Monthly Cab Requirements *
                        </Label>
                        <Input
                          id="monthlyCabReq"
                          name="monthlyCabReq"
                          type="number"
                          min="1"
                          value={form.monthlyCabReq}
                          onChange={handleChange}
                          required
                          placeholder="e.g. 10"
                          className="mt-1"
                          data-ocid="corporate.input"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="pickupLocations"
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          Pickup Locations *
                        </Label>
                        <Textarea
                          id="pickupLocations"
                          name="pickupLocations"
                          value={form.pickupLocations}
                          onChange={handleChange}
                          required
                          placeholder="Enter locations separated by commas"
                          rows={3}
                          className="mt-1"
                          data-ocid="corporate.textarea"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gold hover:bg-gold-dark text-navy font-bold uppercase tracking-widest"
                        data-ocid="corporate.submit_button"
                      >
                        {loading ? (
                          <>
                            <Loader2 size={15} className="mr-2 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          "Submit Inquiry"
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* WHY CHOOSE US */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-6">
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
                  Why Partner With Us
                </p>
                <h2 className="text-2xl font-extrabold text-foreground uppercase">
                  Why Corporates Choose MTS
                </h2>
              </div>
              <div className="space-y-5">
                {whyUs.map((item, i) => (
                  <div
                    key={item.title}
                    className="flex gap-4"
                    data-ocid={`corporate.item.${i + 1}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                      <item.icon size={20} className="text-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-sm mb-1 uppercase">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-navy rounded-xl">
                <h4 className="text-gold font-bold text-sm uppercase mb-3">
                  Our Corporate Clients Include
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Pepsico",
                    "JBM",
                    "RMP",
                    "Bright Source",
                    "TS Technocrats",
                    "Agarwal Metals",
                  ].map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-full"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
