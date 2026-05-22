import { useState, type FormEvent } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(555) 123-4567',
    detail: 'Mon-Fri 8am-5pm CST',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@limelightings.com',
    detail: 'We reply within 24 hours',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '1234 Industrial Blvd, Suite 100',
    detail: 'Houston, TX 77001',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Monday - Friday',
    detail: '8:00 AM - 5:00 PM CST',
  },
];

const projectTypes = [
  'Commercial Building',
  'Industrial Facility',
  'Residential',
  'Infrastructure',
  'Renovation',
  'Other',
];

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#003466] overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <img src="/images/service-3.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#003466]/80 to-[#003466]" />
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <span className="overline block mb-4 text-[#00A9CE]">Get in Touch</span>
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
          Contact Us
        </h1>
        <p className="text-white/70 text-lg max-w-[600px] mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
          Ready to discuss your next project? Our team is here to answer your questions and provide a free estimate.
        </p>
      </div>
    </section>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg text-center">
        <div className="w-20 h-20 bg-[#00A9CE]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-[#00A9CE]" />
        </div>
        <h3 className="text-[#003466] text-2xl mb-4">Thank You!</h3>
        <p className="text-[#555555] leading-relaxed max-w-[400px] mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
          Your inquiry has been received. A member of our team will contact you within 24 business hours to discuss your project.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
      <h3 className="text-[#003466] text-2xl mb-2">Send an Inquiry</h3>
      <p className="text-[#555555] text-sm mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
        Fill out the form below and we'll get back to you shortly.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-[#003466] text-sm font-medium mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-[#E0E0E0] rounded-lg text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#00A9CE] focus:border-transparent transition-all"
            placeholder="John Smith"
          />
        </div>
        <div>
          <label className="block text-[#003466] text-sm font-medium mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-[#E0E0E0] rounded-lg text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#00A9CE] focus:border-transparent transition-all"
            placeholder="john@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-[#003466] text-sm font-medium mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-[#E0E0E0] rounded-lg text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#00A9CE] focus:border-transparent transition-all"
            placeholder="(555) 123-4567"
          />
        </div>
        <div>
          <label className="block text-[#003466] text-sm font-medium mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Company Name
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-[#E0E0E0] rounded-lg text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#00A9CE] focus:border-transparent transition-all"
            placeholder="ABC Construction"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-[#003466] text-sm font-medium mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
          Project Type
        </label>
        <select
          name="projectType"
          value={formData.projectType}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-[#E0E0E0] rounded-lg text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#00A9CE] focus:border-transparent transition-all bg-white"
        >
          <option value="">Select project type</option>
          {projectTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="mb-8">
        <label className="block text-[#003466] text-sm font-medium mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
          Project Details *
        </label>
        <textarea
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-[#E0E0E0] rounded-lg text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#00A9CE] focus:border-transparent transition-all resize-none"
          placeholder="Tell us about your project requirements, timeline, and any specific needs..."
        />
      </div>

      <button
        type="submit"
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4" />
        Send Inquiry
      </button>
    </form>
  );
}

function ContactInfo() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="space-y-8">
      {/* Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {contactInfo.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-10 h-10 bg-[#00A9CE]/10 rounded-lg flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-[#00A9CE]" />
              </div>
              <span className="block text-xs text-[#555555] uppercase tracking-wider mb-1">{item.label}</span>
              <span className="block text-[#003466] font-medium text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                {item.value}
              </span>
              <span className="block text-[#555555] text-xs mt-1">{item.detail}</span>
            </div>
          );
        })}
      </div>

      {/* Map Placeholder */}
      <div className="bg-white rounded-xl overflow-hidden shadow-sm">
        <div className="aspect-[16/9] bg-[#E0E0E0] relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.789!2d-95.3698!3d29.7604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQ1JzM3LjQiTiA5NcKwMjInMTEuMyJX!5e0!3m2!1sen!2sus!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '300px' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lime Lightings Location"
          />
        </div>
        <div className="p-6">
          <h4 className="text-[#003466] font-semibold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
            Houston Headquarters
          </h4>
          <p className="text-[#555555] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
            1234 Industrial Blvd, Suite 100, Houston, TX 77001
          </p>
        </div>
      </div>
    </div>
  );
}

function FAQSection() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const faqs = [
    {
      q: 'What types of projects do you handle?',
      a: 'We specialize in structural steel, miscellaneous metals, and ornamental architectural metalwork for commercial, industrial, residential, and infrastructure projects.',
    },
    {
      q: 'What is your typical lead time?',
      a: 'Lead times vary based on project complexity and current workload. Typically, simple projects take 4-6 weeks while complex structures may require 12-16 weeks. Contact us for a specific timeline.',
    },
    {
      q: 'Do you provide installation services?',
      a: 'Yes, we have experienced erection crews that handle on-site installation across Texas and surrounding states. We coordinate closely with general contractors to ensure seamless integration.',
    },
    {
      q: 'What certifications do you hold?',
      a: 'We are AISC certified, AWS D1.1 compliant, and maintain ISO 9001 quality management certification. All welders are certified to applicable AWS codes.',
    },
  ];

  return (
    <section ref={sectionRef} className="section-padding bg-[#F7F2EC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="overline block mb-4">Common Questions</span>
          <h2 className="text-[#003466] text-3xl md:text-[42px] leading-tight mb-6">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="max-w-[800px] mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm"
            >
              <h4 className="text-[#003466] font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                {faq.q}
              </h4>
              <p className="text-[#555555] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <>
      <HeroSection />
      <section className="section-padding bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
      <FAQSection />
    </>
  );
}
