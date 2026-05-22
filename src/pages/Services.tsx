import { useScrollReveal } from '../hooks/useScrollReveal';
import { Link } from 'react-router';
import { Wrench, FileText, Ruler, Flame, Shield, HardHat } from 'lucide-react';

const servicesList = [
  {
    icon: HardHat,
    title: 'Project Management',
    description: 'End-to-end project oversight ensuring on-time, on-budget delivery. Our certified project managers coordinate every phase from initial consultation through final installation, providing a single point of contact for streamlined communication.',
    features: ['Timeline Planning', 'Budget Management', 'Progress Reporting', 'Quality Control'],
  },
  {
    icon: FileText,
    title: 'Drafting & Design',
    description: 'Expert CAD technicians create precise technical drawings and 3D models. We use advanced software including Tekla Structures and AutoCAD to ensure every detail is captured before fabrication begins.',
    features: ['3D Modeling', 'Shop Drawings', 'Erection Plans', 'BIM Integration'],
  },
  {
    icon: Ruler,
    title: 'Structural Detailing',
    description: 'Comprehensive steel detailing services for complex commercial and industrial structures. Our detailers produce fabrication-ready drawings with exact material specifications and connection details.',
    features: ['Connection Design', 'Material Takeoffs', 'CNC Data', 'Assembly Drawings'],
  },
  {
    icon: Flame,
    title: 'Welding & Fabrication',
    description: 'Certified welders and fabricators working in our state-of-the-art facility. We handle everything from simple cuts to complex multi-component assemblies with precision and efficiency.',
    features: ['MIG/TIG/Stick Welding', 'CNC Cutting', 'Beam Line Processing', 'Custom Fabrication'],
  },
  {
    icon: Shield,
    title: 'Finishing & Coating',
    description: 'Protective coating services to ensure longevity and aesthetics. From hot-dip galvanizing to custom powder coating, we provide finishes that withstand the toughest environments.',
    features: ['Hot-Dip Galvanizing', 'Powder Coating', 'Paint Systems', 'Fireproofing'],
  },
  {
    icon: Wrench,
    title: 'Installation & Erection',
    description: 'Experienced field crews for safe, efficient on-site installation. We coordinate with general contractors to minimize disruption and ensure code-compliant assembly of all structural components.',
    features: ['Site Coordination', 'Crane Services', 'Safety Compliance', 'Final Inspection'],
  },
];

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#003466] overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src="/images/service-1.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#003466]/80 to-[#003466]" />
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <span className="overline block mb-4 text-[#00A9CE]">What We Do</span>
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
          Steel Fabrication Services
        </h1>
        <p className="text-white/70 text-lg max-w-[600px] mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
          Comprehensive metal fabrication solutions tailored to your project's unique requirements.
        </p>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof servicesList[0]; index: number }) {
  const Icon = service.icon;
  const cardRef = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={cardRef}
      className={`flex flex-col lg:flex-row gap-8 lg:gap-12 py-12 lg:py-16 border-b border-[#E0E0E0] ${
        index % 2 === 1 ? 'lg:flex-row-reverse' : ''
      }`}
    >
      <div className="lg:w-1/2">
        <div className="w-14 h-14 bg-[#00A9CE]/10 rounded-xl flex items-center justify-center mb-6">
          <Icon className="w-7 h-7 text-[#00A9CE]" />
        </div>
        <h3 className="text-[#003466] text-2xl lg:text-3xl mb-4">{service.title}</h3>
        <p className="text-[#555555] leading-relaxed mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
          {service.description}
        </p>
        <Link
          to="/contact"
          className="text-[#00A9CE] font-semibold text-sm uppercase tracking-wider hover:text-[#003466] transition-colors"
        >
          Get a Quote →
        </Link>
      </div>
      <div className="lg:w-1/2">
        <div className="bg-[#F7F2EC] rounded-xl p-6 lg:p-8">
          <h4 className="text-[#003466] font-semibold text-sm uppercase tracking-wider mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Capabilities
          </h4>
          <ul className="grid grid-cols-2 gap-3">
            {service.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-[#555555]">
                <span className="w-1.5 h-1.5 bg-[#00A9CE] rounded-full flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ServicesList() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {servicesList.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}

function EquipmentSection() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="section-padding bg-[#F7F2EC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="overline block mb-4">Our Facility</span>
            <h2 className="text-[#003466] text-3xl md:text-[42px] leading-tight mb-6">
              State-of-the-Art Equipment
            </h2>
            <p className="text-[#555555] leading-relaxed mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
              Our 85,000 sq. ft. fabrication facility houses the latest CNC machinery, automated beam lines,
              and advanced welding stations. This investment in technology allows us to maintain the highest
              standards of precision while meeting aggressive production schedules.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <span className="block text-[#003466] text-3xl" style={{ fontFamily: "'DM Serif Display', serif" }}>85k</span>
                <span className="text-sm text-[#555555]">Sq Ft Facility</span>
              </div>
              <div>
                <span className="block text-[#003466] text-3xl" style={{ fontFamily: "'DM Serif Display', serif" }}>12</span>
                <span className="text-sm text-[#555555]">CNC Machines</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden">
            <img
              src="/images/process-2.jpg"
              alt="CNC plasma cutter in action"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 lg:py-24 bg-[#00A9CE]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-white text-3xl md:text-[42px] leading-tight mb-6">
          Ready to Start Your Project?
        </h2>
        <p className="text-white/80 text-lg max-w-[500px] mx-auto mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
          Contact our team today for a free consultation and project estimate.
        </p>
        <Link to="/contact" className="btn-white inline-block">
          Contact Us
        </Link>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <HeroSection />
      <ServicesList />
      <EquipmentSection />
      <CTASection />
    </>
  );
}
