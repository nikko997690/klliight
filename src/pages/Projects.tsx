import { useState } from 'react';
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal';
import { Link } from 'react-router';
import { MapPin, Calendar, Weight } from 'lucide-react';

const categories = ['All', 'Commercial', 'Industrial', 'Residential', 'Infrastructure'];

const projects = [
  {
    id: 1,
    title: 'Metro Office Complex',
    category: 'Commercial',
    location: 'Downtown Houston, TX',
    year: '2024',
    tonnage: '340 tons',
    description: 'Complete structural steel framework for a 12-story commercial office building including moment frames, braced frames, and composite floor systems.',
    image: '/images/project-1.jpg',
    featured: true,
  },
  {
    id: 2,
    title: 'Riverside Industrial Park',
    category: 'Industrial',
    location: 'Baytown, TX',
    year: '2024',
    tonnage: '520 tons',
    description: 'Heavy industrial facility with crane-supporting steel structures, mezzanines, and specialized equipment platforms.',
    image: '/images/project-2.jpg',
    featured: false,
  },
  {
    id: 3,
    title: 'Highland Park Residences',
    category: 'Residential',
    location: 'Austin, TX',
    year: '2023',
    tonnage: '180 tons',
    description: 'Luxury multi-family residential complex featuring exposed steel architectural elements and custom ornamental metalwork.',
    image: '/images/product-4.jpg',
    featured: false,
  },
  {
    id: 4,
    title: 'Harbor Bridge Replacement',
    category: 'Infrastructure',
    location: 'Corpus Christi, TX',
    year: '2023',
    tonnage: '2,100 tons',
    description: 'Major infrastructure project involving custom steel bridge components, pedestrian walkways, and support structures.',
    image: '/images/process-3.jpg',
    featured: false,
  },
  {
    id: 5,
    title: 'Lakeside Shopping Center',
    category: 'Commercial',
    location: 'San Antonio, TX',
    year: '2023',
    tonnage: '290 tons',
    description: 'Open-air retail development with architecturally exposed steel canopies, decorative columns, and custom signage supports.',
    image: '/images/product-2.jpg',
    featured: false,
  },
  {
    id: 6,
    title: 'Meridian Data Center',
    category: 'Industrial',
    location: 'Dallas, TX',
    year: '2022',
    tonnage: '410 tons',
    description: 'Mission-critical data center expansion with seismic-resistant steel framing and redundant structural systems.',
    image: '/images/product-3.jpg',
    featured: false,
  },
];

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#003466] overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <img src="/images/about-hero.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#003466]/90 to-[#003466]" />
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <span className="overline block mb-4 text-[#00A9CE]">Portfolio</span>
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
          Featured Projects
        </h1>
        <p className="text-white/70 text-lg max-w-[600px] mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
          A selection of our most impactful steel fabrication and erection projects across Texas.
        </p>
      </div>
    </section>
  );
}

function FeaturedProject({ project }: { project: typeof projects[0] }) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="mb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden bg-white shadow-lg">
        <div className="aspect-[16/10] lg:aspect-auto overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <span className="text-[#00A9CE] text-xs font-medium uppercase tracking-wider mb-3">
            {project.category}
          </span>
          <h3 className="text-[#003466] text-2xl lg:text-3xl mb-4">{project.title}</h3>
          <p className="text-[#555555] leading-relaxed mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
            {project.description}
          </p>
          <div className="flex flex-wrap gap-6 mb-8">
            <div className="flex items-center gap-2 text-sm text-[#555555]">
              <MapPin className="w-4 h-4 text-[#00A9CE]" />
              {project.location}
            </div>
            <div className="flex items-center gap-2 text-sm text-[#555555]">
              <Calendar className="w-4 h-4 text-[#00A9CE]" />
              {project.year}
            </div>
            <div className="flex items-center gap-2 text-sm text-[#555555]">
              <Weight className="w-4 h-4 text-[#00A9CE]" />
              {project.tonnage}
            </div>
          </div>
          <Link to="/contact" className="btn-primary self-start">
            Similar Project? Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProjectGrid({ filteredProjects }: { filteredProjects: typeof projects }) {
  const gridRef = useStaggerReveal<HTMLDivElement>('.project-card');

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {filteredProjects.map((project) => (
        <div
          key={project.id}
          className="project-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group"
        >
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6">
            <span className="text-[#00A9CE] text-xs font-medium uppercase tracking-wider">
              {project.category}
            </span>
            <h3 className="text-[#003466] text-xl mt-2 mb-2">{project.title}</h3>
            <p className="text-[#555555] text-sm leading-relaxed mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              {project.description.slice(0, 100)}...
            </p>
            <div className="flex items-center gap-4 text-xs text-[#555555]">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#00A9CE]" />
                {project.location.split(',')[0]}
              </span>
              <span>{project.tonnage}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredProjects = activeCategory === 'All'
    ? projects.filter(p => !p.featured)
    : projects.filter(p => !p.featured && p.category === activeCategory);
  const featuredProject = projects.find(p => p.featured);

  return (
    <>
      <HeroSection />
      <section className="section-padding bg-[#F7F2EC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          {/* Featured Project */}
          {featuredProject && <FeaturedProject project={featuredProject} />}

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[#003466] text-white'
                    : 'bg-white text-[#003466] hover:bg-[#003466] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <ProjectGrid filteredProjects={filteredProjects} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#003466]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-white text-3xl md:text-[42px] leading-tight mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-white/70 text-lg max-w-[500px] mx-auto mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
            Let's discuss how we can bring your vision to life with precision steel fabrication.
          </p>
          <Link to="/contact" className="btn-white inline-block">
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  );
}
