import React, { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Start', href: '#start' },
  { label: 'O nas', href: '#o-nas' },
  { label: 'Usługi', href: '#uslugi' },
  { label: 'Cennik', href: '#cennik' },
  { label: 'Opinie', href: '#opinie' },
  { label: 'Kontakt', href: '#kontakt' },
];

const SERVICES = [
  { title: 'Stomatologia zachowawcza z endodoncją', desc: 'Leczenie próchnicy, wypełnienia, leczenie kanałowe z wykorzystaniem nowoczesnych metod.', icon: '🦷' },
  { title: 'Stomatologia dziecięca', desc: 'Przyjazna opieka stomatologiczna dla najmłodszych pacjentów w komfortowych warunkach.', icon: '👶' },
  { title: 'Profilaktyka i higienizacja', desc: 'Profesjonalne czyszczenie zębów, scaling, piaskowanie i fluoryzacja.', icon: '✨' },
  { title: 'Protetyka', desc: 'Korony, mosty, protezy — przywracamy piękny i funkcjonalny uśmiech.', icon: '😁' },
];

const HOURS = [
  { day: 'Poniedziałek', hours: '08:00–11:00, 12:00–15:00' },
  { day: 'Wtorek', hours: '12:00–18:00' },
  { day: 'Środa', hours: '08:00–14:00' },
  { day: 'Czwartek', hours: '14:00–20:00' },
  { day: 'Piątek', hours: '08:00–14:00' },
  { day: 'Sobota', hours: 'Zamknięte' },
  { day: 'Niedziela', hours: 'Zamknięte' },
];

const REVIEWS = [
  { text: 'Bardzo miła obsługa i profesjonalne podejście do pacjenta.', author: 'Anna K.' },
  { text: 'Polecam szczególnie dla dzieci, lekarze mają świetne podejście.', author: 'Marek W.' },
  { text: 'Szybkie terminy i rzetelne leczenie.', author: 'Katarzyna P.' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur shadow-md z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <a href="#start" className="text-xl font-bold text-primary">NZOZ Dent</a>
        <button className="md:hidden text-primary text-2xl" onClick={() => setOpen(!open)}>☰</button>
        <div className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:static top-16 left-0 right-0 bg-white md:bg-transparent shadow-md md:shadow-none gap-1 md:gap-6 p-4 md:p-0`}>
          {NAV_ITEMS.map(i => (
            <a key={i.href} href={i.href} onClick={() => setOpen(false)} className="text-gray-700 hover:text-primary font-medium py-2 md:py-0 transition-colors">{i.label}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="start" className="pt-16 min-h-[80vh] flex items-center bg-cover bg-center relative" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80)' }}>
      <div className="absolute inset-0 bg-primary/70"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-white text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Profesjonalna Opieka Stomatologiczna w Poznaniu</h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl">Twój uśmiech jest naszym priorytetem. Zapraszamy do nowoczesnego gabinetu NZOZ Dent.</p>
        <a href="tel:+48618709155" className="inline-block bg-white text-primary font-semibold px-8 py-4 rounded-lg hover:bg-secondary transition-colors text-lg">📞 Zadzwoń i umów wizytę</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="o-nas" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">O nas</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80" alt="Gabinet stomatologiczny" className="rounded-2xl shadow-lg" />
          <div>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">NZOZ Dent to gabinet stomatologiczny z wieloletnim doświadczeniem, działający w sercu Poznania przy ulicy Czerniejewskiej 26. Od lat zapewniamy naszym pacjentom kompleksową opiekę stomatologiczną na najwyższym poziomie.</p>
            <p className="text-gray-700 text-lg leading-relaxed">Nasz zespół tworzą doświadczeni specjaliści, którzy łączą wiedzę medyczną z indywidualnym podejściem do każdego pacjenta. Komfort i bezpieczeństwo naszych pacjentów są dla nas priorytetem.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="uslugi" className="py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-12 text-center">Usługi</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(s => (
            <div key={s.title} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow flex flex-col">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-lg font-semibold text-primary mb-2">{s.title}</h3>
              <p className="text-gray-600 flex-grow">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const prices = [
    { name: 'Konsultacja stomatologiczna', price: 'od 100 zł' },
    { name: 'Wypełnienie kompozytowe', price: 'od 200 zł' },
    { name: 'Leczenie kanałowe', price: 'od 400 zł' },
    { name: 'Scaling + piaskowanie', price: 'od 250 zł' },
    { name: 'Korona porcelanowa', price: 'od 1200 zł' },
    { name: 'Proteza całkowita', price: 'od 1800 zł' },
  ];
  return (
    <section id="cennik" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Cennik</h2>
        <p className="text-center text-gray-600 mb-8">Ceny orientacyjne. Dokładna wycena po konsultacji.</p>
        <div className="bg-secondary/20 rounded-2xl overflow-hidden">
          {prices.map((p, i) => (
            <div key={p.name} className={`flex justify-between items-center px-6 py-4 ${i % 2 === 0 ? 'bg-white' : 'bg-secondary/20'}`}>
              <span className="text-gray-700 font-medium">{p.name}</span>
              <span className="text-primary font-bold">{p.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OpeningHours() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Godziny otwarcia</h2>
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {HOURS.map((h, i) => (
            <div key={h.day} className={`flex justify-between px-6 py-3 ${i % 2 === 0 ? '' : 'bg-secondary/20'} ${h.hours === 'Zamknięte' ? 'text-gray-400' : 'text-gray-700'}`}>
              <span className="font-medium">{h.day}</span><span>{h.hours}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section id="opinie" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-4 text-center">Opinie</h2>
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">⭐ 3.9/5</div>
          <p className="text-gray-600">na podstawie 27 opinii Google</p>
          <a href="https://www.google.com/maps/search/NZOZ%20Dent%20Czerniejewska%2026%2C%2061-038%20Pozna%C5%84%2C%20Poland/reviews" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors font-medium">Zobacz wszystkie opinie w Google</a>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map(r => (
            <div key={r.author} className="bg-secondary/20 rounded-2xl p-6">
              <p className="text-gray-700 italic mb-4">"{r.text}"</p>
              <p className="text-primary font-semibold">— {r.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="kontakt" className="py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-12 text-center">Kontakt</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-primary mb-2">📍 Adres</h3>
              <a href="https://www.google.com/maps/search/NZOZ%20Dent%20Czerniejewska%2026%2C%2061-038%20Pozna%C5%84%2C%20Poland" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-primary transition-colors">Czerniejewska 26, 61-038 Poznań</a>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary mb-2">📞 Telefon</h3>
              <a href="tel:+48618709155" className="text-gray-700 hover:text-primary transition-colors text-xl">+48 61 870 91 55</a>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary mb-2">🕐 Godziny otwarcia</h3>
              <div className="space-y-1 text-sm text-gray-700">
                {HOURS.map(h => (
                  <div key={h.day} className="flex justify-between max-w-xs">
                    <span>{h.day}</span><span className={h.hours === 'Zamknięte' ? 'text-gray-400' : ''}>{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg min-h-[400px]">
            <iframe title="Mapa NZOZ Dent" src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Czerniejewska+26,+61-038+Poznań,+Poland&zoom=15" width="100%" height="100%" style={{ border: 0, minHeight: '400px' }} allowFullScreen loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-white py-8">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-lg font-semibold mb-2">NZOZ Dent</p>
        <p className="text-white/80">Czerniejewska 26, 61-038 Poznań | Tel: +48 61 870 91 55</p>
        <p className="text-white/60 mt-4 text-sm">© {new Date().getFullYear()} NZOZ Dent. Wszelkie prawa zastrzeżone.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Pricing />
      <OpeningHours />
      <ReviewsSection />
      <Contact />
      <Footer />
    </div>
  );
}
