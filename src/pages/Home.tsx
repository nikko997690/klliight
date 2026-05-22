import { Link } from 'react-router';
import WireframeWave from '../components/WireframeWave';
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal';

const stats = [
  { value: '100+', label: 'Projects Delivered' },
  { value: '2,400', label: 'Tons of Steel' },
  { value: '25,500+', label: 'Hours of Detailing' },
  { value: '40+', label: 'Years of Experience' },
];

const services = [
  {
    image: '/images/service-1.jpg',
    title: 'Project Management',
    description: 'Strategic planning and execution for seamless project delivery from concept to completion.',
  },
  {
    image: '/images/service-2.jpg',
    title: 'Drafting',
    description: 'Precision technical drawings and documentation using the latest CAD technology.',
  },
  {
    image: '/images/service-3.jpg',
    title: 'Structural Detailing',
    description: 'Comprehensive steel detailing for fabrication with meticulous accuracy.',
  },
];

function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#F7F2EC] overflow-hidden">
      <WireframeWave />
      {/* Left content */}
      <div className="relative z-10 flex items-center min-h-screen">
        <div className="w-full lg:w-[45%] px-6 lg:px-[8vw] py-32">
          <span className="overline block mb-6">Custom Metalcraft Solutions</span>
          <h1 className="text-[#003466] text-4xl md:text-5xl lg:text-[52px] leading-[1.15] mb-6">
            Custom Metal Fabrication for Commercial & Residential Projects
          </h1>
          <p className="text-[#555555] text-lg max-w-[440px] mb-9" style={{ fontFamily: "'Inter', sans-serif" }}>
            Over 40 years of experience in architectural and structural steel solutions.
          </p>
          <Link to="/projects" className="btn-primary inline-block">
            Discover Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}

function IntroSection() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="section-padding bg-[#F7F2EC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left */}
          <div>
            <span className="overline block mb-4">Customized Steel Solutions</span>
            <h2 className="text-[#003466] text-3xl md:text-[42px] leading-tight">
              Innovation in Every Piece
            </h2>
          </div>
          {/* Right */}
          <div>
            <p className="text-[#333333] text-base lg:text-lg leading-relaxed mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
              We are leading steel fabricators offering comprehensive in-house services including drafting,
              welding, finishing, and installation of structural steel, miscellaneous metals, and ornamental
              architectural metal products. From the design phase through project completion, our team provides
              a single point of contact, ensuring exceptional service at every stage.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="btn-primary">
                Our Services
              </Link>
              <Link to="/projects" className="btn-outline">
                Our Work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const cardsRef = useStaggerReveal<HTMLDivElement>('.service-card');

  return (
    <section className="section-padding bg-[#00A9CE]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <span className="overline block mb-4 text-white/80">Services</span>
        <h2 className="text-white text-3xl md:text-[42px] leading-tight mb-6">
          Structural & Miscellaneous Steel Detailing
        </h2>
        <p className="text-white/80 text-base lg:text-lg max-w-[700px] mx-auto mb-12" style={{ fontFamily: "'Inter', sans-serif" }}>
          Our highly skilled team includes project managers, draftsmen, and checkers, all dedicated to
          delivering precise and reliable detailing services.
        </p>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden text-left hover:transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-white text-xl font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {service.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Link to="/services" className="btn-outline-white inline-block">
          Discover More
        </Link>
      </div>
    </section>
  );
}

function StatsSection() {
  const statsRef = useStaggerReveal<HTMLDivElement>('.stat-item');

  return (
    <section className="section-padding bg-[#F7F2EC]">
      <div ref={statsRef} className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-16">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item text-center">
              <span className="block text-[#003466] text-4xl md:text-6xl mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>
                {stat.value}
              </span>
              <span className="overline block">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  const ctaRef = useScrollReveal<HTMLElement>();

  return (
    <section ref={ctaRef} className="py-20 lg:py-24 bg-[#003466]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-white text-3xl md:text-[42px] leading-tight mb-10">
          We're Ready to Bring Your Next Project to Life
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/projects" className="btn-outline-white">
            View Our Work
          </Link>
          <Link to="/contact" className="btn-white">
            Get a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <StatsSection />
      <CTABanner />
    </>
  );
}
