'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Get In Touch
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl">
            Have a project in mind or want to learn more about our services? We&apos;d
            love to hear from you. Reach out and let&apos;s create something amazing
            together.
          </p>
        </section>

        {/* Contact Info Cards */}
        <section className="bg-secondary py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Mail,
                  title: 'Email',
                  detail: 'marketing@intefind.com',
                  description: 'Send us an email and we&apos;ll respond within 24 hours.',
                },
                {
                  icon: Phone,
                  title: 'Phone',
                  detail: '+91 9844199335 , 9060222456',
                   
                  description: 'Call us during business hours for immediate assistance.',
                },
                {
                  icon: MapPin,
                  title: 'Location',
                  detail: '2nd Floor Above Shanathinatha Book Store M.G Road,Tumkur-572101 Karnataka, India  ',
                  description: 'Visit our office for face-to-face discussions.',
                },
              ].map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="p-8 bg-background border border-border rounded-sm text-center">
                    <IconComponent size={40} className="text-accent mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {info.title}
                    </h3>
                    <p className="font-semibold text-accent mb-2">{info.detail}</p>
                    <p className="text-sm text-foreground/70">{info.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-sm bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-sm bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border rounded-sm bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                  >
                    <option value="">Select a subject</option>
                    <option value="digital-solutions">Digital Solutions</option>
                    <option value="edutech">EdTech Program</option>
                    <option value="partnership">Partnership Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-border rounded-sm bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Send Message
                  <ArrowRight size={18} />
                </button>

                {submitted && (
                  <div className="p-4 bg-secondary border border-accent rounded-sm text-center">
                    <p className="text-accent font-semibold">
                      Thank you! We&apos;ll get back to you soon.
                    </p>
                  </div>
                )}
              </form>
            </div>

            {/* Info Section */}
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-foreground mb-8">Why Contact Intefind?</h2>

              <div className="space-y-6">
                {[
                  {
                    title: 'Expert Team',
                    description:
                      'Our experienced professionals are ready to discuss your unique needs and provide tailored solutions.',
                  },
                  {
                    title: 'Fast Response',
                    description:
                      'We value your time. Expect responses to your inquiries within 24 hours.',
                  },
                  {
                    title: 'Personalized Consultation',
                    description:
                      'Every project is unique. We offer free initial consultations to understand your requirements.',
                  },
                  {
                    title: '24/7 Support',
                    description:
                      'Our support team is available around the clock for urgent inquiries and project updates.',
                  },
                ].map((item, index) => (
                  <div key={index} className="p-6 bg-secondary border border-border rounded-sm">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-secondary py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  q: 'What is the typical project timeline?',
                  a: 'Project timelines vary based on scope and complexity. After consultation, we provide a detailed timeline for your project.',
                },
                {
                  q: 'Do you offer maintenance services?',
                  a: 'Yes, we provide ongoing maintenance and support packages to ensure your solution runs smoothly.',
                },
                {
                  q: 'How do I enroll in EdTech programs?',
                  a: 'Simply fill out our contact form or call us directly. Our team will guide you through the enrollment process.',
                },
                {
                  q: 'Can you work within my budget?',
                  a: 'We offer flexible pricing models and can tailor solutions to fit your budget while maintaining quality.',
                },
              ].map((item, index) => (
                <div key={index} className="p-6 bg-background border border-border rounded-sm">
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {item.q}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg opacity-80 mb-8 max-w-2xl mx-auto">
              Let&apos;s connect and explore how we can help you achieve your goals.
            </p>
            <a
              href="mailto:hello@intifind.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-sm hover:opacity-90 transition-opacity"
            >
              Email Us Today
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
