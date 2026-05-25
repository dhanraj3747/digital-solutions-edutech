import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { HeroSlider } from '@/components/hero-slider';
import { MinimalBackground3D } from '@/components/minimal-background-3d';
import { EdTechSection } from '@/components/edtech-section';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Zap, Users, Lightbulb, Target, Rocket, Globe, Smartphone, Settings, Palette, Search, Share2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1 pt-8 md:pt-12">
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20 relative">
            {/* Left Content */}
            <div className="relative z-10 animate-slide-up">
              <div className="inline-block mb-6">
                <span className="px-4 py-2 bg-accent/10 border border-accent/30 text-accent rounded-full text-sm font-semibold">
                  Tumkur-based SaaS Innovation
                </span>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
                Digital Excellence <span className="text-accent">Meets</span> Innovation
              </h1>
              <p className="text-lg text-foreground/70 mb-8 leading-relaxed max-w-xl">
                Transform your business with cutting-edge digital solutions. Empower students through world-class technical training. We&apos;re your partner in growth from Tumkur to the world.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/digital-solutions"
                  className="px-8 py-4 bg-accent text-accent-foreground font-bold rounded-lg hover-lift inline-flex items-center justify-center gap-2 shadow-lg"
                >
                  Our Services
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-foreground text-foreground font-bold rounded-lg hover:bg-foreground hover:text-background transition-all inline-flex items-center justify-center"
                >
                  Get Started
                </Link>
              </div>
            </div>

            {/* Right Side - Slider with 3D Background */}
            <div className="relative">
              <MinimalBackground3D />
              <div className="relative z-20">
                <HeroSlider />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-secondary/40 border-t border-b border-border py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '500+', label: 'Clients Served' },
                { value: '150+', label: 'Projects Delivered' },
                { value: '2000+', label: 'Students Trained' },
                { value: '2015', label: 'Years Experience' },
              ].map((stat, index) => (
                <div key={index} className="text-center group cursor-pointer">
                  <div className="text-4xl md:text-5xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <p className="text-foreground/60 font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who We Are Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="mb-16">
            <span className="text-accent font-bold text-sm tracking-widest uppercase">About Intefind</span>
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mt-2 mb-8 leading-tight">
              Who We Are
            </h2>
            <p className="text-xl text-foreground/70 leading-relaxed max-w-3xl">
              Intefind is a Tumkur-based SaaS company dedicated to transforming businesses and education through innovative digital solutions. Since our inception, we&apos;ve been committed to delivering excellence and fostering growth in the digital landscape. Our team combines technical expertise with a deep understanding of market needs to create solutions that matter.
            </p>
          </div>
        </section>

        {/* Three Pillars Section */}
        <section className="bg-secondary/60 py-20 md:py-32 border-t border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-accent font-bold text-sm tracking-widest uppercase">What We Do</span>
              <h2 className="text-5xl md:text-6xl font-bold text-foreground mt-2">Our Core Pillars</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: 'Digital Solutions',
                  description: 'We craft cutting-edge digital solutions including web development, mobile apps, custom software, and strategic branding. Our services help businesses establish a strong digital presence.',
                  color: 'accent',
                },
                {
                  icon: Users,
                  title: 'EdTech Training',
                  description: 'We empower engineering and PU students through comprehensive training programs. From placement preparation to competitive exam coaching, we prepare students for success.',
                  color: 'accent',
                },
                {
                  icon: Lightbulb,
                  title: 'Innovation Hub',
                  description: 'We collaborate with businesses and students to create innovative solutions. Our ecosystem fosters creativity, expertise, and real-world problem-solving capabilities.',
                  color: 'accent',
                },
              ].map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={index}
                    className="group p-8 rounded-xl border-2 border-accent/30 bg-background hover-lift transition-all hover:border-accent hover:bg-accent/5"
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-all">
                      <Icon size={24} className="text-accent group-hover:text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">{pillar.title}</h3>
                    <p className="text-foreground/70 leading-relaxed">{pillar.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="text-center mb-16">
            <span className="text-accent font-bold text-sm tracking-widest uppercase">Our Direction</span>
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mt-2">Vision & Mission</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="group p-12 rounded-xl border-2 border-accent/40 bg-gradient-to-br from-accent/5 to-transparent hover-lift relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300 animate-float">
                  <Target size={32} className="text-accent-foreground" />
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  To be the leading SaaS company transforming education and business growth through innovative digital solutions, creating a future where technology empowers every individual and organization to reach their full potential.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="group p-12 rounded-xl border-2 border-accent/40 bg-gradient-to-br from-accent/5 to-transparent hover-lift relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center mb-6 group-hover:-rotate-12 transition-transform duration-300 animate-float" style={{ animationDelay: '0.2s' }}>
                  <Rocket size={32} className="text-accent-foreground" />
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  To deliver exceptional digital solutions and educational services that drive success. We are committed to innovation, excellence, and creating lasting value for our clients and students while maintaining the highest standards.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Digital Solutions Overview */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-border">
          <div className="mb-16">
            <span className="text-accent font-bold text-sm tracking-widest uppercase">Services</span>
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mt-2">Digital Solutions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: 'Web Development',
                description: 'Modern, responsive websites that convert visitors into customers.',
                image: '/web-development.jpg',
                icon: Globe,
              },
              {
                title: 'App Development',
                description: 'Native and cross-platform mobile apps for iOS and Android.',
                image: '/app-development.jpg',
                icon: Smartphone,
              },
              {
                title: 'Custom Software',
                description: 'Enterprise solutions tailored to your specific business needs.',
                image: '/custom-software.jpg',
                icon: Settings,
              },
              {
                title: 'Branding',
                description: 'Strategic branding that captures your vision and values.',
                image: '/branding.jpg',
                icon: Palette,
              },
              {
                title: 'SEO & Content',
                description: 'Boost visibility and engage your audience with quality content.',
                image: '/seo-content.jpg',
                icon: Search,
              },
              {
                title: 'Social Media',
                description: 'Strategic social media management to grow your online presence.',
                image: '/social-media.jpg',
                icon: Share2,
              },
            ].map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <div
                  key={index}
                  className="group relative rounded-xl border-2 border-border bg-background hover-lift hover:border-accent transition-all overflow-hidden h-64"
                >
                  {/* Background Image - Hidden by default, shown on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent"></div>
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    {/* Icon and Title - Always visible */}
                    <div>
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                        <ServiceIcon size={20} className="text-accent" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-white transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    {/* Description - Slides up on hover */}
                    <p className="text-foreground/70 leading-relaxed text-sm group-hover:text-white/90 group-hover:translate-y-0 translate-y-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <Link
              href="/digital-solutions"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-bold rounded-lg hover-lift shadow-lg"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        {/* EdTech Overview */}
        <EdTechSection />

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-border">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent/60 opacity-10"></div>
            <div className="relative p-12 md:p-16 border-2 border-accent/30 rounded-2xl bg-gradient-to-br from-background to-background via-accent/5 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed">
                Whether you need digital solutions or EdTech training, we&apos;re here to help you succeed. Join hundreds of satisfied clients and students who have transformed their futures with Intifind.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-accent text-accent-foreground font-bold rounded-lg hover-lift inline-flex items-center justify-center gap-2 shadow-lg"
                >
                  Contact Us Today
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/digital-solutions"
                  className="px-8 py-4 border-2 border-accent text-accent font-bold rounded-lg hover:bg-accent hover:text-accent-foreground transition-all inline-flex items-center justify-center"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
