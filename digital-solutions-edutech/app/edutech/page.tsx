'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ArrowRight, BookOpen, Users, Trophy, Target, Zap, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function EdTech() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Transforming Education for Student Success
          </h1>
          <p className="text-lg text-foreground/70 max-w-3xl mb-8">
            Intifind provides comprehensive training and platforms for engineering and
            PU students to excel in placements and competitive exams.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-sm hover:opacity-90 transition-opacity"
          >
            Enroll Now
            <ArrowRight size={18} />
          </Link>
        </section>

        {/* Key Offerings */}
        <section className="bg-secondary py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Our Programs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Users,
                  title: 'Placement Training',
                  description:
                    'Industry-standard curriculum designed to prepare students for career success. Resume building, interview prep, and soft skills training.',
                },
                {
                  icon: Trophy,
                  title: 'Competitive Exam Prep',
                  description:
                    'Comprehensive preparation for GATE, CAT, NEET, and other competitive exams with expert faculty and proven methodologies.',
                },
                {
                  icon: BookOpen,
                  title: 'Learning Platform',
                  description:
                    'Access to extensive resources, video lectures, practice questions, and personalized learning paths available 24/7.',
                },
              ].map((program, index) => {
                const IconComponent = program.icon;
                return (
                  <div
                    key={index}
                    className="p-8 bg-background border border-border rounded-sm hover:border-accent transition-colors group"
                  >
                    <IconComponent
                      size={40}
                      className="text-accent mb-6 group-hover:scale-110 transition-transform"
                    />
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {program.title}
                    </h3>
                    <p className="text-foreground/70 leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Course Details Section */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            What You&apos;ll Learn
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-8">
                Engineering Excellence
              </h3>
              <ul className="space-y-4 mb-8">
                {[
                  'Core technical concepts and advanced topics',
                  'Problem-solving and coding practices',
                  'Interview preparation and mock tests',
                  'Soft skills and communication training',
                  'Career guidance and mentorship',
                  'Industry insights and real-world projects',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Infographic Container Layer */}
            <div className="relative w-full h-[450px] bg-secondary/30 rounded-2xl overflow-hidden border border-border shadow-xl group">
              <Image
                src="/engg.png"
                alt="Engineering Excellence Skill and Career Development Cycle"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-2 transition-all duration-500 group-hover:scale-[1.02]"
                priority
              />
            </div>
          </div>
        </section>

        {/* Student Success */}
        <section className="bg-primary text-primary-foreground py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center">
              Student Success Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  stat: '95%',
                  label: 'Placement Rate',
                },
                {
                  stat: '10K+',
                  label: 'Students Trained',
                },
                {
                  stat: '500+',
                  label: 'Companies Partnered',
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl font-bold text-accent mb-2">
                    {item.stat}
                  </div>
                  <p className="text-lg opacity-80">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Approach */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Our Learning Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                title: 'Goal-Oriented',
                description:
                  'Every module is designed with clear objectives aligned to placement and exam requirements.',
              },
              {
                icon: Zap,
                title: 'Interactive Learning',
                description:
                  'Live sessions, workshops, and group discussions ensure active learning and better retention.',
              },
              {
                icon: Users,
                title: 'Expert Mentorship',
                description:
                  'Learn directly from industry professionals and top educators with years of experience.',
              },
              {
                icon: CheckCircle,
                title: 'Continuous Assessment',
                description:
                  'Regular tests, quizzes, and mock interviews track progress and identify areas for improvement.',
              },
            ].map((approach, index) => {
              const IconComponent = approach.icon;
              return (
                <div key={index} className="p-6 bg-secondary border border-border rounded-sm">
                  <IconComponent size={32} className="text-accent mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {approach.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {approach.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Platform Features */}
        <section className="bg-secondary py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Platform Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Video Lectures',
                'Live Q&A Sessions',
                'Practice Problems',
                'Mock Tests',
                'Progress Tracking',
                'Expert Guidance',
                'Study Materials',
                '24/7 Support',
              ].map((feature, index) => (
                <div
                  key={index}
                  className="p-4 bg-background border border-border rounded-sm text-center hover:border-accent transition-colors"
                >
                  <p className="font-semibold text-foreground">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="bg-primary text-primary-foreground rounded-sm p-12 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Start Your Success Journey Today
            </h2>
            <p className="text-lg opacity-80 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have transformed their careers with
              Intifind&apos;s EdTech programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-sm hover:opacity-90 transition-opacity"
              >
                Enroll Now
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-primary-foreground text-primary-foreground font-semibold rounded-sm hover:bg-primary-foreground hover:text-primary transition-colors"
              >
                Learn More
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}