import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal';
import { Link } from 'react-router';
import { ClipboardList, PenTool, Factory, Truck, CheckCircle, Phone } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Phone,
    title: 'Initial Consultation',
    description: 'We begin with a thorough consultation to understand your project requirements, timeline, and budget. Our team visits the site when necessary to gather critical measurements and assess conditions.',
    image: '/images/service-2.jpg',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Design & Engineering',
    description: 'Our drafting team creates detailed 3D models and shop drawings using Tekla Structures and AutoCAD. We coordinate with architects and structural engineers to ensure every detail meets specifications.',
    image: '/images/process-1.jpg',
  },
  {
    number: '03',
    icon: ClipboardList,
    title: 'Material Procurement',
    description: 'We source high-quality steel from certified mills and suppliers. Our purchasing team ensures all materials meet grade requirements and arrive on schedule to maintain production timelines.',
    image: '/images/process-2.jpg',
  },
  {
    number: '04',
    icon: Factory,
    title: 'Fabrication',
    description: 'Components are precision-cut, drilled, welded, and assembled in our 85,000 sq. ft. facility. Each piece undergoes rigorous quality inspection at multiple stages of production.',
    image: '/images/service-1.jpg',
  },
  {
    number: '05',
    icon: Truck,
    title: 'Delivery & Installation',
    description: 'Fabricated components are carefully loaded and transported to the job site. Our experienced erection crews install each piece safely and efficiently, coordinating with the general contractor.',
    image: '/images/process-3.jpg',
  },
  {
    number: '06',
    icon: CheckCircle,
    title: 'Quality Assurance',
    description: 'Final inspections ensure all work meets code requirements and design specifications. We provide complete documentation including as-built drawings and material certifications.',
    image: '/images/project-1.jpg',
  },
];

const qualityStandards = [
  { standard: 'AISC Certification', description: 'American Institute of Steel Construction certified fabrication facility' },
  { standard: 'AWS D1.1', description: 'Structural Welding Code - Steel compliance for all welders' },
  { standard: 'OSHA Compliant', description: 'Full adherence to OSHA safety standards across all operations' },
  { standard: 'ISO 9001', description: 'Quality management system certification' },
];

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#003466] overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/process.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#003466]/90 to-[#003466]" />
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <span className="overline block mb-4 text-[#00A9CE]">How We Work</span>
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
          Our Process
        </h1>
        <p className="text-white/70 text-lg max-w-[600px] mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
          A streamlined, six-step approach that ensures precision, quality, and on-time delivery on every project.
        </p>
      </div>
    </section>
  );
}

function TimelineStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const Icon = step.icon;
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-12 lg:py-16 ${
        index % 2 === 1 ? 'lg:flex-row-reverse' : ''
      }`}
    >
      <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
        <div className="aspect-[16/10] rounded-xl overflow-hidden">
          <img
            src={step.image}
            alt={step.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
      <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[#00A9CE] text-5xl font-light" style={{ fontFamily: "'DM Serif Display', serif" }}>
            {step.number}
          </span>
          <div className="w-12 h-12 bg-[#00A9CE]/10 rounded-xl flex items-center justify-center">
            <Icon className="w-6 h-6 text-[#00A9CE]" />
          </div>
        </div>
        <h3 className="text-[#003466] text-2xl lg:text-3xl mb-4">{step.title}</h3>
        <p className="text-[#555555] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
          {step.description}
        </p>
      </div>
    </div>
  );
}

function ProcessTimeline() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {steps.map((step, index) => (
          <TimelineStep key={index} step={step} index={index} />
        ))}
      </div>
    </section>
  );
}

function QualitySection() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const cardsRef = useStaggerReveal<HTMLDivElement>('.quality-card');

  return (
    <section ref={sectionRef} className="section-padding bg-[#F7F2EC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="overline block mb-4">Our Commitment</span>
          <h2 className="text-[#003466] text-3xl md:text-[42px] leading-tight mb-6">
            Quality Standards
          </h2>
          <p className="text-[#555555] text-lg max-w-[600px] mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            We maintain the highest industry certifications to ensure every project meets or exceeds expectations.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {qualityStandards.map((item, index) => (
            <div
              key={index}
              className="quality-card bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-[#00A9CE]/10 rounded-xl flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-[#00A9CE]" />
              </div>
              <h3 className="text-[#003466] text-lg font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                {item.standard}
              </h3>
              <p className="text-[#555555] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-[#00A9CE]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-white text-3xl md:text-[42px] leading-tight mb-6">
          Let's Build Something Together
        </h2>
        <p className="text-white/80 text-lg max-w-[500px] mx-auto mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
          From concept to completion, we're with you every step of the way.
        </p>
        <Link to="/contact" className="btn-white inline-block">
          Start Your Project
        </Link>
      </div>
    </section>
  );
}

export default function Process() {
  return (
    <>
      <HeroSection />
      <ProcessTimeline />
      <QualitySection />
      <CTASection />
    </>
  );
}
