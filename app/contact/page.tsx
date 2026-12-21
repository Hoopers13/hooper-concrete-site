"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useRef, useState } from "react"
import { asset } from "@/lib/media"

export default function ContactPage() {
  const mountedAt = useRef(Date.now())
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    message: "",
  })

  const [status, setStatus] = useState("");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");
    const elapsedMs = Date.now() - mountedAt.current;
    if (elapsedMs < 5000) {
      // Sub-5-second sessions are treated as bots; skip email and CRM.
      setStatus("error");
      return;
    }
    try {
      // Email (primary, governs UX) and CRM POST fire together; a CRM hiccup never blocks the lead.
      const [emailResult, crmResult] = await Promise.allSettled([
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, elapsedMs }),
        }),
        fetch("/api/crm-lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: formData.name,
            email: formData.email,
            phone: formData.phone,
            projectType: formData.projectType,
            projectLocation: formData.location,
            projectDetails: formData.message,
          }),
        }),
      ]);

      if (crmResult.status === "rejected" || !crmResult.value.ok) {
        console.error("CRM lead POST failed:", crmResult);
      }

      if (emailResult.status === "fulfilled" && emailResult.value.ok) {
        setStatus("success");
        setFormData({ ...formData, name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <>
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={asset("/videos/hero%20header%20large%20concrete%20job%20on%20building.mp4")}
            poster={asset("/concrete-contact-form.png")}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="absolute inset-0 hero-gradient" style={{ opacity: 0.45 }} aria-hidden="true" />

          <div className="container mx-auto px-4 relative z-50">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
                Contact Hooper & Sons
              </h1>
              <p className="text-xl text-white mb-8 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                Ready to start your concrete construction project? Get in touch with Florida's premier concrete
                construction company. We provide free consultations and detailed estimates for all projects.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                  <a href="tel:(352) 234-4191">Call (352) 234-4191</a>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                  <a href="#contact-form">Get Free Quote</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-primary-foreground">📞</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Phone</h3>
                <p className="text-muted-foreground mb-2">Call us for immediate assistance</p>
                <a href="tel:(352) 234-4191" className="text-primary font-semibold hover:underline">
                  (352) 234-4191
                </a>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-secondary-foreground">📧</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Email</h3>
                <p className="text-muted-foreground mb-2">Send us your project details</p>
                <a href="mailto:estimating@hooperandsonsconcrete.com" className="text-primary font-semibold hover:underline">
                  estimating@hooperandsonsconcrete.com
                </a>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-accent-foreground">📍</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Office Address</h3>
                <p className="text-muted-foreground mb-2">16297 Cortez Blvd<br></br>Brooksville, FL 34601</p>
                <span className="text-primary font-semibold block mb-1">LIC SCC131153462</span>
                <span className="text-primary font-semibold">Statewide Coverage</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact-form" className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-foreground mb-4">Get Your Free Quote</h2>
                <p className="text-xl text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours with a detailed estimate.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label htmlFor="projectType" className="block text-sm font-medium text-foreground mb-2">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        <option value="">Select project type</option>
                        <option value="commercial">Commercial Construction</option>
                        <option value="residential">Residential Construction</option>
                        <option value="tilt-up">Tilt-Up Construction</option>
                        <option value="foundation">Foundation Work</option>
                        <option value="driveway">Driveway/Walkway</option>
                        <option value="patio">Patio/Pool Deck</option>
                        <option value="repair">Concrete Repair</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-foreground mb-2">
                      Project Location *
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="City, Florida"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Please describe your project, including size, timeline, and any specific requirements..."
                    />
                  </div>

                  <div className="text-center">
                    <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90 text-lg px-12 py-6">
                      {status === "success"
                        ? "Request Sent!"
                        : status === "error"
                        ? "Error. Try Again"
                        : "Send My Quote Request"}
                    </Button>
                    <p className="text-sm text-muted-foreground mt-4">
                      {status === "success"
                        ? "Thank you! We'll respond within 24 hours."
                        : status === "error"
                        ? "There was an error sending your request. Please try again."
                        : "We'll respond within 24 hours with a detailed estimate"}
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Contact FAQ</h2>
              <p className="text-xl text-muted-foreground">
                Common questions about contacting Hooper & Sons for concrete construction
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  How can I contact Hooper & Sons for a concrete project?
                </h3>
                <p className="text-muted-foreground">
                  You can contact Hooper & Sons by calling (352) 234-4191, emailing estimating@hooperandsonsconcrete.com, or filling
                  out our online contact form. We provide free consultations and estimates for all concrete construction
                  projects throughout Florida.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  How quickly will Hooper & Sons respond to my quote request?
                </h3>
                <p className="text-muted-foreground">
                  We respond to all quote requests within 24 hours. For urgent projects, you can call us directly at
                  (352) 234-4191 for immediate assistance and faster response times.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  What information should I include when requesting a concrete construction quote?
                </h3>
                <p className="text-muted-foreground">
                  Please include your project type (commercial or residential), location in Florida, project size,
                  timeline, and any specific requirements. The more details you provide, the more accurate your estimate
                  will be.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Does Hooper & Sons provide free estimates for concrete projects?
                </h3>
                <p className="text-muted-foreground">
                  Yes, we provide free, no-obligation estimates for all concrete construction projects throughout
                  Florida. Contact us by phone, email, or our online form to schedule your free consultation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Service Areas</h2>
              <p className="text-xl text-muted-foreground">
                We proudly serve communities throughout Florida with professional concrete construction services
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto text-center">
              {[
                "Tampa",
                "Orlando",
                "Miami",
                "Jacksonville",
                "Fort Lauderdale",
                "Naples",
                "Gainesville",
                "Tallahassee",
                "Pensacola",
                "Sarasota",
                "Fort Myers",
                "West Palm Beach",
              ].map((city) => (
                <div
                  key={city}
                  className="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition-shadow"
                >
                  <span className="font-medium text-foreground">{city}</span>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-muted-foreground">
                Don't see your city listed?{" "}
                <a href="tel:(352) 234-4191" className="text-primary hover:underline">
                  Call us
                </a>{" "}
                to discuss your project location.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
