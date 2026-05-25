import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ArrowRight, Code, Smartphone, Zap, Palette, TrendingUp, MessageSquare } from 'lucide-react';
import Link from 'next/link';

export default function DigitalSolutions() {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description:
        'We create stunning, responsive websites that work seamlessly across all devices. From concept to deployment, we build digital experiences that engage and convert.',
      features: [
        'Responsive design',
        'SEO optimized',
        'Fast performance',
        'Modern frameworks',
      ],
    },
    {
      icon: Smartphone,
      title: 'App Development',
      description:
        'Native and cross-platform mobile applications tailored to your business needs. We develop apps that users love and businesses rely on.',
      features: [
        'iOS & Android',
        'Cross-platform solutions',
        'Native performance',
        'App store optimization',
      ],
    },
    {
      icon: Zap,
      title: 'Custom Software Development',
      description:
        'Enterprise-grade software solutions built specifically for your unique challenges. Scalable, secure, and designed for growth.',
      features: [
        'Enterprise solutions',
        'Scalable architecture',
        'Security first',
        'Complete integration',
      ],
    },
    {
      icon: Palette,
      title: 'Branding & Design',
      description:
        'Strategic branding that tells your story and connects with your audience. We create visual identities that stand out and resonate.',
      features: [
        'Logo design',
        'Brand guidelines',
        'Visual identity',
        'Brand strategy',
      ],
    },
    {
      icon: TrendingUp,
      title: 'SEO & Content Marketing',
      description:
        'Increase your online visibility and drive organic traffic. Our proven strategies ensure your brand reaches the right audience.',
      features: [
        'Keyword research',
        'Content strategy',
        'On-page optimization',
        'Analytics & reporting',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Social Media Management',
      description:
        'Build and engage your community across social platforms. We create content that resonates and strategies that drive growth.',
      features: [
        'Content creation',
        'Community management',
        'Social strategy',
        'Performance tracking',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Our Digital Solutions
          </h1>
          <p className="text-lg text-foreground/70 max-w-3xl mb-8">
            From web and app development to branding and digital marketing, we offer
            comprehensive solutions to transform your business in the digital age.
          </p>
        </section>

        {/* Services Grid */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="p-8 bg-secondary rounded-sm border border-border hover:border-accent hover:shadow-lg transition-all group"
                >
                  <div className="mb-6">
                    <IconComponent
                      size={40}
                      className="text-accent group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-foreground/60 flex items-center gap-2"
                      >
                        <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-secondary py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Our Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  number: '01',
                  title: 'Discovery',
                  description: 'We understand your goals, challenges, and vision.',
                },
                {
                  number: '02',
                  title: 'Strategy',
                  description: 'We create a tailored plan to achieve your objectives.',
                },
                {
                  number: '03',
                  title: 'Development',
                  description: 'Our team brings your vision to life with precision.',
                },
                {
                  number: '04',
                  title: 'Delivery',
                  description: 'Launch, support, and continuous optimization.',
                },
              ].map((step, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-accent mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-foreground/70 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Why Choose Intifind?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: 'Experienced Team',
                description:
                  'Our experts have years of experience delivering world-class digital solutions across diverse industries.',
              },
              {
                title: 'Client-Centric Approach',
                description:
                  'We prioritize your goals and work collaboratively to ensure your vision is perfectly realized.',
              },
              {
                title: 'Cutting-Edge Technology',
                description:
                  'We use the latest tools and frameworks to ensure your solution is modern, scalable, and future-proof.',
              },
              {
                title: 'Proven Track Record',
                description:
                  'We have successfully delivered projects for startups, SMEs, and enterprises across multiple sectors.',
              },
            ].map((item, index) => (
              <div key={index} className="p-6 border border-border rounded-sm">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg opacity-80 mb-8 max-w-2xl mx-auto">
              Let's discuss how our digital solutions can help you achieve your goals.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-sm hover:opacity-90 transition-opacity"
            >
              Start Your Project
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
