
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ClinicContent } from './types';

// --- Components ---

const Navbar = ({ clinicName }: { clinicName: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Treatments', path: '/treatments' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-3 glass shadow-sm border-b border-white/20' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xs font-black shadow-lg shadow-blue-200">ED</div>
          <span className="hidden sm:inline">{clinicName}</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`text-sm font-medium transition-all duration-300 ${location.pathname === link.path ? 'text-blue-600 scale-105' : 'text-gray-500 hover:text-gray-900'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/book" className="px-6 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-all shadow-lg hover:shadow-2xl transform hover:-translate-y-1">
            Book Appointment
          </Link>
        </div>

        <div className="md:hidden flex items-center">
          <Link to="/book" className="mr-4 px-4 py-2 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg">
            Book
          </Link>
          <button className="w-10 h-10 flex flex-col justify-center items-end gap-1.5 pr-2">
            <span className="w-6 h-0.5 bg-gray-900 rounded-full"></span>
            <span className="w-4 h-0.5 bg-gray-900 rounded-full"></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

const MobileStickyNav = ({ whatsapp, phone }: { whatsapp: string, phone: string }) => {
  return (
    <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] z-50 glass rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 flex items-center p-2.5 gap-2.5">
      <a href={`tel:${phone}`} className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white/40 text-gray-900 font-bold rounded-2xl text-[13px] tracking-wide active:scale-95 transition-transform">
        <span>📞</span> Call Clinic
      </a>
      <a 
        href={`https://wa.me/${whatsapp}?text=Hi,%20I%20would%20like%20to%20book%20an%20appointment.`} 
        target="_blank"
        rel="noopener noreferrer"
        className="flex-[1.8] flex items-center justify-center gap-2 py-3.5 bg-green-500 text-white font-bold rounded-2xl text-[13px] tracking-wide shadow-lg active:scale-95 transition-all"
      >
        <span>💬</span> WhatsApp
      </a>
    </div>
  );
};

// --- Pages ---

const HomePage = ({ content }: { content: ClinicContent }) => (
  <div className="animate-in fade-in duration-1000">
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={content.heroImage} alt="Clinic Interior" className="w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/40 to-transparent"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <span className="inline-block py-1.5 px-5 rounded-full bg-blue-50 text-blue-600 text-[11px] font-black uppercase tracking-[0.2em] mb-8">
            Premium Indian Dental Excellence
          </span>
          <h1 className="text-6xl md:text-[5.5rem] font-bold tracking-tighter text-gray-900 mb-8 leading-[1.05]">
            Mastery in <br/><span className="text-blue-600">Every Detail.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 font-light leading-relaxed max-w-lg">
            Experience the pinnacle of dentistry at {content.clinicName}. Where artisanal skill meets futuristic technology.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <Link to="/book" className="w-full sm:w-auto px-10 py-5 bg-gray-900 text-white font-bold rounded-2xl hover:bg-gray-800 transition-all shadow-2xl text-center hover:-translate-y-1">
              Reserve Consultation
            </Link>
            <Link to="/about" className="w-full sm:w-auto px-10 py-5 glass text-gray-900 font-bold rounded-2xl hover:bg-white transition-all text-center">
              Our Philosophy
            </Link>
          </div>
        </div>
      </div>
    </section>

    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="text-sm uppercase tracking-[0.3em] text-blue-600 font-black mb-4">Elite Standards</h2>
          <p className="text-4xl font-bold tracking-tight">Why Elite Dental Studio?</p>
        </div>
        <div className="grid md:grid-cols-3 gap-16">
          {content.highlights.map((item, idx) => (
            <div key={idx} className="group p-10 rounded-[2.5rem] bg-gray-50/50 border border-gray-100 hover:bg-white hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] hover:-translate-y-3 transition-all duration-700">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl mb-8 shadow-xl shadow-blue-100 group-hover:rotate-6 transition-transform">
                {idx === 0 ? '🌍' : idx === 1 ? '🛋️' : '💉'}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-500 font-light leading-relaxed text-base">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const AboutPage = ({ content }: { content: ClinicContent }) => (
  <div className="pt-40 pb-32 min-h-screen bg-white animate-in slide-in-from-bottom-10 duration-1000">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-24 items-center mb-40">
        <div>
          <h2 className="text-sm uppercase tracking-[0.3em] text-blue-600 font-black mb-6">Our Legacy</h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-10 leading-tight">Engineering the Future of Smiles.</h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed mb-8">
            At {content.clinicName}, we view dentistry as a delicate balance between engineering precision and artistic vision. 
          </p>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            Our Gurgaon-based studio is equipped with the world's most advanced digital diagnostics, ensuring your journey is efficient and painless.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="pt-12">
            <div className="rounded-[2.5rem] overflow-hidden shadow-xl aspect-[3/4] mb-6">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" alt="Clinic Interior" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <div className="rounded-[2.5rem] overflow-hidden shadow-xl aspect-[3/4]">
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" alt="Advanced Tech" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="text-center mb-20">
          <h2 className="text-sm uppercase tracking-[0.3em] text-blue-600 font-black mb-4">The Faculty</h2>
          <h2 className="text-5xl font-bold">Meet Our Visionaries</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          {content.doctors.map((dr) => (
            <div key={dr.id} className="group glass p-10 rounded-[3.5rem] flex flex-col md:flex-row gap-10 items-center border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-700">
              <div className="w-56 h-56 rounded-[2.5rem] overflow-hidden flex-shrink-0 shadow-xl group-hover:scale-105 transition-transform duration-700">
                <img src={dr.image} alt={dr.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">{dr.name}</h3>
                <p className="text-blue-600 font-bold mb-1 text-sm">{dr.designation}</p>
                <p className="text-gray-400 text-[11px] uppercase tracking-[0.2em] font-black mb-6">{dr.specialty}</p>
                <p className="text-gray-500 font-light text-sm leading-relaxed">{dr.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const TreatmentsPage = ({ services }: { services: ClinicContent['services'] }) => (
  <div className="pt-40 pb-32 min-h-screen bg-gray-50 animate-in slide-in-from-bottom-10 duration-1000">
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-24 text-center max-w-3xl mx-auto">
        <h2 className="text-sm uppercase tracking-[0.3em] text-blue-600 font-black mb-6">Our Portfolio</h2>
        <h1 className="text-6xl font-bold tracking-tight text-gray-900 mb-8 leading-tight">Elite Treatments.</h1>
        <p className="text-xl text-gray-500 font-light">Bespoke dental solutions utilizing global precision standards.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        {services.map((service) => (
          <div key={service.id} className="group relative overflow-hidden rounded-[3rem] bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-700">
            <div className="h-72 overflow-hidden">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            </div>
            <div className="p-10 relative">
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-500 font-light text-sm leading-relaxed mb-8">{service.description}</p>
              <Link to="/book" className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                Book Procedure <span>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const GalleryPage = ({ gallery }: { gallery: ClinicContent['gallery'] }) => (
  <div className="pt-40 pb-32 min-h-screen animate-in slide-in-from-bottom-10 duration-1000">
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-24 text-center">
        <h2 className="text-sm uppercase tracking-[0.3em] text-blue-600 font-black mb-6">The Studio</h2>
        <h1 className="text-6xl font-bold tracking-tight text-gray-900 mb-8">Visual Journey.</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {gallery.map((img) => (
          <div key={img.id} className="relative group overflow-hidden rounded-[3.5rem] aspect-video shadow-2xl">
            <img src={img.url} alt={img.caption} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12 backdrop-blur-sm duration-500">
              <p className="text-white text-3xl font-light tracking-tight">{img.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ContactPage = ({ content }: { content: ClinicContent }) => (
  <div className="pt-40 pb-32 min-h-screen bg-gray-50 animate-in slide-in-from-bottom-10 duration-1000">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-24">
      <div>
        <h2 className="text-sm uppercase tracking-[0.3em] text-blue-600 font-black mb-6">Connection</h2>
        <h1 className="text-6xl font-bold tracking-tight text-gray-900 mb-12">Contact Us.</h1>
        <div className="space-y-12">
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gray-400 font-black mb-4">Location</h3>
            <p className="text-2xl text-gray-700 font-light leading-relaxed">{content.address}</p>
          </div>
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gray-400 font-black mb-4">Direct Contact</h3>
            <p className="text-lg text-gray-700 font-light">{content.email}</p>
            <p className="text-lg text-gray-700 font-light">{content.phone}</p>
          </div>
          <div className="pt-8">
            <a href={`https://wa.me/${content.whatsapp}`} className="inline-flex items-center gap-4 px-10 py-5 bg-green-500 text-white rounded-2xl font-bold shadow-2xl transition-all">
              Chat on WhatsApp <span>💬</span>
            </a>
          </div>
        </div>
      </div>
      <div className="h-[700px] rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white">
        <iframe src={content.googleMapsUrl} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
      </div>
    </div>
  </div>
);

const AppointmentPage = ({ content }: { content: ClinicContent }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', service: content.services[0]?.title || '', date: '', time: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*Appointment Request*\nName: ${formData.name}\nService: ${formData.service}\nDate: ${formData.date}\nTime: ${formData.time}`;
    window.open(`https://wa.me/${content.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="pt-40 pb-32 min-h-screen bg-gray-50/30 animate-in slide-in-from-bottom-10 duration-1000">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="text-6xl font-bold tracking-tight text-gray-900 mb-8 leading-tight">Book Your Visit.</h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-10 glass p-12 md:p-20 rounded-[4rem] border border-white shadow-2xl">
          <input required type="text" placeholder="Full Name" className="w-full px-8 py-5 bg-white rounded-3xl border-none ring-1 ring-gray-200 outline-none" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
          <input required type="tel" placeholder="Phone" className="w-full px-8 py-5 bg-white rounded-3xl border-none ring-1 ring-gray-200 outline-none" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
          <select className="w-full px-8 py-5 bg-white rounded-3xl border-none ring-1 ring-gray-200 outline-none cursor-pointer" value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})}>
            {content.services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-8">
            <input required type="date" className="px-8 py-5 bg-white rounded-3xl border-none ring-1 ring-gray-200 outline-none" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
            <input required type="time" className="px-8 py-5 bg-white rounded-3xl border-none ring-1 ring-gray-200 outline-none" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
          </div>
          <button type="submit" className="w-full py-6 bg-blue-600 text-white font-black rounded-[2rem] shadow-xl hover:bg-blue-700 transition-all">Confirm on WhatsApp 💬</button>
        </form>
      </div>
    </div>
  );
};

const Footer = ({ content }: { content: ClinicContent }) => (
  <footer className="bg-white pt-32 pb-16 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-20 mb-20">
        <div className="col-span-2">
          <Link to="/" className="text-3xl font-bold tracking-tighter text-gray-900 mb-8 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-sm font-black shadow-xl shadow-blue-100">ED</div>
            {content.clinicName}
          </Link>
          <p className="text-xl text-gray-500 font-light max-w-sm mb-12 leading-relaxed">{content.tagline}</p>
        </div>
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] text-gray-900 font-black mb-10">Navigation</h4>
          <ul className="space-y-6 text-base text-gray-500 font-light">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/treatments">Treatments</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] text-gray-900 font-black mb-10">Facility</h4>
          <p className="text-base text-gray-500 font-light leading-relaxed">{content.address}</p>
        </div>
      </div>
      <div className="pt-16 border-t border-gray-100 text-center">
        <p className="text-[10px] text-gray-400 uppercase tracking-[0.4em] font-black">© 2024 {content.clinicName}. Luxury Oral Care.</p>
      </div>
    </div>
  </footer>
);

// --- App Root ---

function App() {
  const [content, setContent] = useState<ClinicContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('./content.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load content');
        return res.json();
      })
      .then(data => setContent(data))
      .catch(err => setError(err.message));
  }, []);

  useEffect(() => {
    if (content) {
      document.title = `${content.clinicName} | Elite Dental Care`;
    }
  }, [content]);

  if (error) return <div className="h-screen flex items-center justify-center text-red-500 font-bold">Error: {error}</div>;
  if (!content) return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#fbfbfd]">
      <div className="w-16 h-16 rounded-3xl bg-blue-600 animate-pulse flex items-center justify-center text-white font-black shadow-2xl shadow-blue-200">ED</div>
      <p className="mt-8 text-xs uppercase tracking-[0.5em] font-black text-gray-300">Initializing Experience</p>
    </div>
  );

  return (
    <Router>
      <div className="min-h-screen relative pb-28 md:pb-0 selection:bg-blue-100 selection:text-blue-900">
        <Navbar clinicName={content.clinicName} />
        <Routes>
          <Route path="/" element={<HomePage content={content} />} />
          <Route path="/about" element={<AboutPage content={content} />} />
          <Route path="/treatments" element={<TreatmentsPage services={content.services} />} />
          <Route path="/gallery" element={<GalleryPage gallery={content.gallery} />} />
          <Route path="/contact" element={<ContactPage content={content} />} />
          <Route path="/book" element={<AppointmentPage content={content} />} />
        </Routes>
        <Footer content={content} />
        <MobileStickyNav whatsapp={content.whatsapp} phone={content.phone} />
      </div>
    </Router>
  );
}

export default App;
