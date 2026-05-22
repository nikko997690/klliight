import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="bg-[#002C5C] text-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="36" height="36" rx="8" fill="#00A9CE"/>
                <path d="M10 26L18 8L26 26H10Z" fill="#003466"/>
                <path d="M14 26L18 16L22 26H14Z" fill="#F7F2EC"/>
              </svg>
              <span className="text-xl text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Lime Lightings
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Custom Metal Fabrication for Commercial & Residential Projects. Over 40 years of excellence in steel.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-[0.08em] mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'About', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Projects', path: '/projects' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/70 text-sm hover:text-[#00A9CE] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-[0.08em] mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                'Project Management',
                'Drafting & Design',
                'Structural Detailing',
                'Welding & Fabrication',
                'Installation',
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-white/70 text-sm hover:text-[#00A9CE] transition-colors duration-200"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-[0.08em] mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="text-white/70 text-sm">
                <span className="block text-white/50 text-xs uppercase tracking-wider mb-1">Phone</span>
                (555) 123-4567
              </li>
              <li className="text-white/70 text-sm">
                <span className="block text-white/50 text-xs uppercase tracking-wider mb-1">Email</span>
                info@limelightings.com
              </li>
              <li className="text-white/70 text-sm">
                <span className="block text-white/50 text-xs uppercase tracking-wider mb-1">Address</span>
                1234 Industrial Blvd, Suite 100<br />
                Houston, TX 77001
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-6 border-t border-white/20">
          <p className="text-white/60 text-sm text-center">
            © 2025 Lime Lightings LLC. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
