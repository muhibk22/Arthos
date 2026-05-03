import type { Metadata } from "next";
import Link from "next/link";
import {
  Heart,
  BookOpen,
  Droplets,
  Users,
  ArrowRight,
  Star,
  Globe,
  HandHeart,
} from "lucide-react";
import Button from "@/components/Button";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "ARTHO'S Humanitarian Society | Hope. Action. Change.",
  description:
    "Join ARTHO'S in creating positive change through volunteering, blood donation, book drives, and community development programs across Bangladesh.",
};

const stats = [
  { label: "Volunteers", value: "500+", icon: Users },
  { label: "Blood Donations", value: "1,200+", icon: Droplets },
  { label: "Books Donated", value: "8,000+", icon: BookOpen },
  { label: "Lives Touched", value: "25,000+", icon: Heart },
];

const programs = [
  {
    title: "Volunteer Program",
    description:
      "Join our growing community of compassionate volunteers and make a tangible difference in people's lives.",
    icon: HandHeart,
    href: "/volunteer",
    badge: "Join Us",
  },
  {
    title: "Blood Donation Drive",
    description:
      "Register as a blood donor and be the lifeline for those in critical need across Bangladesh.",
    icon: Droplets,
    href: "/blood-donation",
    badge: "Save Lives",
  },
  {
    title: "Book Donation Campaign",
    description:
      "Donate books to empower the next generation with knowledge, education, and new opportunities.",
    icon: BookOpen,
    href: "/book-donation",
    badge: "Empower Youth",
  },
  {
    title: "Financial Donations",
    description:
      "Every contribution directly funds healthcare, education, and disaster relief programs.",
    icon: Heart,
    href: "/donate",
    badge: "Donate Now",
  },
];

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "We act with empathy and care for every individual we serve.",
  },
  {
    icon: Star,
    title: "Integrity",
    description: "Transparency and accountability are at the core of everything we do.",
  },
  {
    icon: Globe,
    title: "Community",
    description: "We believe in the power of collective action and solidarity.",
  },
  {
    icon: Users,
    title: "Inclusivity",
    description: "Our doors are open to everyone, regardless of background or belief.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-white overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-[45%] h-full bg-[#1F6F3D]/5 rounded-bl-[100px] -z-10 hidden lg:block" />
        
        <div className="container-arthos py-20 lg:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1F6F3D]/10 text-[#1F6F3D] text-sm font-semibold mb-6">
                <Heart size={14} className="fill-current text-[#1F6F3D]" />
                Serving Bangladesh Since 2018
              </span>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-gray-900 mb-6"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Together We Build a{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1F6F3D] to-[#C9A86A]">
                  Better Tomorrow
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                ARTHO&apos;S Humanitarian Society empowers communities through
                education, health initiatives, blood donation drives, and
                compassionate volunteerism across Bangladesh.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Button href="/donate" size="lg" icon={Heart} iconPosition="left">
                  Donate Now
                </Button>
                <Button
                  href="/volunteer"
                  size="lg"
                  variant="outline"
                >
                  Become a Volunteer
                </Button>
              </div>

              {/* Stats Row integrated in Hero */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-gray-100">
                {stats.map(({ label, value, icon: Icon }) => (
                  <div key={label}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <Icon size={18} className="text-[#C9A86A]" />
                      <span className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Outfit, sans-serif" }}>{value}</span>
                    </div>
                    <div className="text-sm text-gray-500 font-medium">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Visual Composition */}
            <div className="relative h-[400px] sm:h-[500px] lg:h-[650px] w-full mt-10 lg:mt-0">
              <div className="absolute inset-0 rounded-[2rem] overflow-hidden bg-gray-100 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="https://images.unsplash.com/photo-1593113563332-ce6b7f92f1db?auto=format&fit=crop&q=80" 
                  alt="Children smiling - ARTHO'S impact"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              
              {/* Floating aesthetic element */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#E8D3A5] flex items-center justify-center shrink-0">
                    <HandHeart className="text-[#1F6F3D]" size={28} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg leading-tight mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>Join the Movement</div>
                    <div className="text-sm text-gray-500">Every helping hand makes a difference</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-arthos">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-semibold text-[#1F6F3D] uppercase tracking-widest mb-3">
              Our Programs
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-gray-900"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Ways You Can Make an Impact
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              From volunteering to financial support, every contribution shapes a
              stronger, more caring Bangladesh.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program) => (
              <Card
                key={program.title}
                title={program.title}
                description={program.description}
                icon={program.icon}
                badge={program.badge}
                href={program.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="container-arthos">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-sm font-semibold text-[#1F6F3D] uppercase tracking-widest mb-3">
                Our Values
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                What Drives Us Every Single Day
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                We are guided by a deep sense of duty to serve our community. Our
                work is rooted in values that prioritize human dignity,
                transparency, and meaningful change.
              </p>
              <Button href="/about" variant="outline" icon={ArrowRight} iconPosition="right">
                Learn Our Story
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#1F6F3D]/30 transition-colors group"
                >
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#1F6F3D]/10 mb-4 group-hover:bg-[#1F6F3D]/20 transition-colors">
                    <Icon size={20} className="text-[#1F6F3D]" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding gradient-primary text-white">
        <div className="container-arthos text-center">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Ready to Change a Life Today?
          </h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8">
            Whether you give your time, blood, books, or money — every act of
            kindness creates ripples of change throughout our community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/donate" size="lg" variant="secondary">
              Make a Donation
            </Button>
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold border-2 border-white text-white rounded-full hover:bg-white hover:text-[#1F6F3D] transition-all"
            >
              Join as Volunteer
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="section-padding bg-gray-50">
        <div className="container-arthos">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-block text-sm font-semibold text-[#1F6F3D] uppercase tracking-widest mb-3">
                Latest News
              </span>
              <h2
                className="text-3xl font-bold text-gray-900"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                From Our Blog
              </h2>
            </div>
            <Link
              href="/blog"
              className="flex items-center gap-1 text-sm font-semibold text-[#1F6F3D] hover:gap-2 transition-all"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card
                key={i}
                title={`Community Impact Story ${i}`}
                description="Discover how our programs are changing lives and building stronger communities one step at a time."
                badge="Story"
                href="/blog"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
