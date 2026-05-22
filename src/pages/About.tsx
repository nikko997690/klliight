import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal';
import { Link } from 'react-router';
import { Award, Users, Clock, Target } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Precision',
    description: 'Every cut, weld, and connection meets exacting standards. We measure twice and fabricate once.',
  },
  {
    icon: Users,
    title: 'Partnership',
    description: 'We view every client as a long-term partner. Your success is our success, from the first sketch to final bolt.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'AISC certification and continuous training ensure our work consistently exceeds industry benchmarks.',
  },
  {
    icon: Clock,
    title: 'Reliability',
    description: 'On-time delivery isn\'t a goal — it\'s a guarantee. We keep your project on schedule and on budget.',
  },
];

const timeline = [
  { year: '1983', event: 'Founded as a small welding shop in Houston, TX' },
  { year: '1992', event: 'Expanded into structural steel fabrication' },
  { year: '2001', event: 'Achieved AISC certification' },
  { year: '2008', event: 'Opened 85,000 sq. ft. state-of-the-art facility' },
  { year: '2015', event: 'Added miscellaneous metals and ornamental division' },
  { year: '2023', event: 'Completed 100th major commercial project' },
];

const team = [
  {
    name: 'Michael Torres',
    role: 'Founder & CEO',
    bio: '40+ years in steel fabrication. Started the company with a single welding machine and a vision for quality.',
    image: '/images/team-1.jpg',
  },
  {
    name: 'Sarah Chen',
    role: 'VP of Operations',
    bio: 'Oversees daily operations, ensuring every project meets our exacting standards for quality and timeliness.',
    image: '/images/team-2.jpg',
  },
  {
    name: 'David Martinez',
    role: 'Chief Estimator',
    bio: 'Leads our estimating department with 20+ years of experience in structural steel pricing and project planning.',
    image: '/images/team-3.jpg',
  },
  {
    name: 'Rachel Kim',
    role: 'Head of Fabrication',
    bio: 'Manages our fabrication floor, implementing lean manufacturing principles to maximize efficiency and quality.',
    image: '/images/team-4.jpg',
  },
];

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#003466] overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img src="/images/about-hero.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#003466]/80 to-[#003466]" />
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <span className="overline block mb-4 text-[#00A9CE]">Our Story</span>
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
          About Lime Lightings
        </h1>
        <p className="text-white/70 text-lg max-w-[600px] mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
          Four decades of craftsmanship, innovation, and unwavering commitment to quality in steel fabrication.
        </p>
      </div>
    </section>
  );
}

function StorySection() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="overline block mb-4">Our Story</span>
            <h2 className="text-[#003466] text-3xl md:text-[42px] leading-tight mb-6">
              Built on Steel, Driven by Excellence
            </h2>
            <p className="text-[#555555] leading-relaxed mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              Founded in 1983 by Michael Torres, Lime Lightings began as a modest welding shop with a singular
              mission: deliver quality metalwork that stands the test of time. Over four decades, we've grown
              into one of Texas's premier structural steel fabrication companies, completing over 100 major
              commercial and industrial projects.
            </p>
            <p className="text-[#555555] leading-relaxed mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
              Today, our 85,000 sq. ft. facility houses cutting-edge CNC machinery, automated beam lines, and
              a team of 60+ skilled professionals. From high-rise office towers to industrial complexes, we
              bring the same dedication to precision that defined our first project.
            </p>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <span className="block text-[#003466] text-3xl" style={{ fontFamily: "'DM Serif Display', serif" }}>40+</span>
                <span className="text-sm text-[#555555]">Years</span>
              </div>
              <div>
                <span className="block text-[#003466] text-3xl" style={{ fontFamily: "'DM Serif Display', serif" }}>60+</span>
                <span className="text-sm text-[#555555]">Team Members</span>
              </div>
              <div>
                <span className="block text-[#003466] text-3xl" style={{ fontFamily: "'DM Serif Display', serif" }}>85k</span>
                <span className="text-sm text-[#555555]">Sq Ft Facility</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="/images/about-hero.jpg"
              alt="Lime Lightings fabrication facility"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  const cardsRef = useStaggerReveal<HTMLDivElement>('.value-card');

  return (
    <section className="section-padding bg-[#F7F2EC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="overline block mb-4">What Drives Us</span>
          <h2 className="text-[#003466] text-3xl md:text-[42px] leading-tight mb-6">
            Our Core Values
          </h2>
        </div>
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="value-card bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 bg-[#00A9CE]/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-7 h-7 text-[#00A9CE]" />
                </div>
                <h3 className="text-[#003466] text-xl mb-3">{value.title}</h3>
                <p className="text-[#555555] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TimelineSection() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="overline block mb-4">Our Journey</span>
          <h2 className="text-[#003466] text-3xl md:text-[42px] leading-tight mb-6">
            Company Timeline
          </h2>
        </div>
        <div className="relative max-w-[800px] mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-[#E0E0E0] lg:-translate-x-px" />
          {timeline.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-start gap-8 mb-12 last:mb-0 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              <div className={`hidden lg:block lg:w-1/2 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                <span className="text-[#00A9CE] text-3xl" style={{ fontFamily: "'DM Serif Display', serif" }}>
                  {item.year}
                </span>
              </div>
              {/* Dot */}
              <div className="absolute left-4 lg:left-1/2 w-3 h-3 bg-[#00A9CE] rounded-full -translate-x-1.5 mt-2" />
              <div className="pl-12 lg:pl-0 lg:w-1/2">
                <span className="lg:hidden text-[#00A9CE] text-xl block mb-1" style={{ fontFamily: "'DM Serif Display', serif" }}>
                  {item.year}
                </span>
                <p className="text-[#555555] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {item.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const cardsRef = useStaggerReveal<HTMLDivElement>('.team-card');

  return (
    <section className="section-padding bg-[#F7F2EC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="overline block mb-4">The People</span>
          <h2 className="text-[#003466] text-3xl md:text-[42px] leading-tight mb-6">
            Leadership Team
          </h2>
        </div>
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="team-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-[#003466] text-lg font-semibold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {member.name}
                </h3>
                <span className="text-[#00A9CE] text-sm font-medium block mb-3">{member.role}</span>
                <p className="text-[#555555] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-[#003466]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-white text-3xl md:text-[42px] leading-tight mb-6">
          Join Our Growing Team
        </h2>
        <p className="text-white/70 text-lg max-w-[500px] mx-auto mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
          We're always looking for talented individuals who share our passion for quality craftsmanship.
        </p>
        <Link to="/contact" className="btn-white inline-block">
          Get in Touch
        </Link>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <ValuesSection />
      <TimelineSection />
      <TeamSection />
      <CTASection />
    </>
  );
}
