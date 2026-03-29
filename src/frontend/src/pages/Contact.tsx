import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import PageHero from "../components/PageHero";
import { useActor } from "../hooks/useActor";

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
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
      await actor.submitGeneralMessage(form);
      setSuccess(true);
      toast.success("Message sent! We'll get back to you shortly.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHero
        title="Contact Us"
        subtitle="Get in touch for bookings, corporate accounts, or any transport enquiry. We're available 24/7."
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-card h-full">
                <CardContent className="p-8">
                  <h2 className="text-xl font-extrabold text-foreground uppercase mb-6">
                    Ketan Tour & Travels
                  </h2>
                  <div className="space-y-5">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                        <Phone size={18} className="text-gold" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                          Phone
                        </p>
                        <a
                          href="tel:9053122767"
                          className="font-bold text-foreground hover:text-gold transition-colors text-lg"
                        >
                          +91 9053122767
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                        <Mail size={18} className="text-gold" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                          Email
                        </p>
                        <a
                          href="mailto:ketantourtravels055@gmail.com"
                          className="font-bold text-foreground hover:text-gold transition-colors break-all"
                        >
                          ketantourtravels055@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                        <MapPin size={18} className="text-gold" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                          Service Area
                        </p>
                        <p className="font-medium text-foreground">
                          Pan-India – NCR, Haryana, Rajasthan & more
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                        <Clock size={18} className="text-gold" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                          Availability
                        </p>
                        <p className="font-medium text-foreground">
                          24 / 7 – 365 days
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Always available for bookings and corporate support
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 p-5 bg-secondary rounded-xl">
                    <h4 className="font-bold text-foreground text-sm mb-2">
                      Quick Booking
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      For immediate bookings, call us directly at{" "}
                      <a href="tel:9053122767" className="text-gold font-bold">
                        +91 9053122767
                      </a>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-card">
                <CardContent className="p-8">
                  <h2 className="text-xl font-extrabold text-foreground uppercase mb-1">
                    Send Us a Message
                  </h2>
                  <p className="text-muted-foreground text-sm mb-6">
                    We'll respond within a few hours.
                  </p>

                  {success ? (
                    <div
                      className="text-center py-10"
                      data-ocid="contact.success_state"
                    >
                      <CheckCircle
                        size={56}
                        className="text-gold mx-auto mb-4"
                      />
                      <h3 className="font-bold text-foreground text-lg mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        Thank you for reaching out. We'll get back to you
                        shortly.
                      </p>
                      <Button
                        className="mt-6 bg-gold hover:bg-gold-dark text-navy font-bold"
                        onClick={() => setSuccess(false)}
                      >
                        Send Another
                      </Button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="space-y-4"
                      data-ocid="contact.modal"
                    >
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label
                            htmlFor="name"
                            className="text-xs font-semibold uppercase tracking-wide"
                          >
                            Full Name *
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Your name"
                            className="mt-1"
                            data-ocid="contact.input"
                          />
                        </div>
                        <div>
                          <Label
                            htmlFor="contact-email"
                            className="text-xs font-semibold uppercase tracking-wide"
                          >
                            Email *
                          </Label>
                          <Input
                            id="contact-email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="your@email.com"
                            className="mt-1"
                            data-ocid="contact.input"
                          />
                        </div>
                      </div>
                      <div>
                        <Label
                          htmlFor="contact-phone"
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          Phone Number
                        </Label>
                        <Input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="mt-1"
                          data-ocid="contact.input"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="message"
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          Message *
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          required
                          placeholder="Tell us about your transport requirement..."
                          rows={5}
                          className="mt-1"
                          data-ocid="contact.textarea"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gold hover:bg-gold-dark text-navy font-bold uppercase tracking-widest"
                        data-ocid="contact.submit_button"
                      >
                        {loading ? (
                          <>
                            <Loader2 size={15} className="mr-2 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
