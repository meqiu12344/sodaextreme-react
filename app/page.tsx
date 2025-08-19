'use client';
import { useEffect, useRef, useState } from 'react';

export default function Page() {
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const navRef = useRef<HTMLUListElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => { setYear(new Date().getFullYear()); }, []);

  // Mobilne menu
  useEffect(() => {
    const btn = btnRef.current; const nav = navRef.current;
    if (!btn || !nav) return;
    const onClick = () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    };
    btn.addEventListener('click', onClick);
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); } };
    document.addEventListener('keydown', onEsc);
    return () => { btn.removeEventListener('click', onClick); document.removeEventListener('keydown', onEsc); };
  }, []);

  // Animacje reveal
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Formularz kontaktowy
  const [formStatus, setFormStatus] = useState<string>('');
  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const data = Object.fromEntries(fd.entries());

    setFormStatus('Wysyłanie...');
    try {
      const res = await fetch('/api/send-contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setFormStatus('Dziękujemy — otrzymaliśmy wiadomość. Skontaktujemy się wkrótce.');
      (ev.target as HTMLFormElement).reset();
    } catch {
      // Fallback mailto
      const body = `Imię/Nazwa: ${data.name}\nEmail: ${data.email}\nTel: ${data.tel || ''}\n\n${data.message}`;
      window.location.href = `mailto:kontakt@sodaextreme.pl?subject=Zapytanie%20wymiany%20CO2&body=${encodeURIComponent(body)}`;
      setFormStatus('Nie wykryto zewnętrznego formularza — otwieram program pocztowy.');
    }
  };

  return (
    <div className="container">
      <video autoPlay muted loop id="myVideo">
        <source src="/images/bg5.mp4" type="video/mp4" />
      </video>

      <header>
        <div className="nav">
          <div className="brand">
            <div className="logo" aria-hidden="true">
              <img src="/images/logo.png" alt="SodaExtreme Logo Image" />
            </div>
            <div>
              <h1 style={{ fontSize: 16, margin: 0 }}>SodaExtreme</h1>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>Wymiana cylindrów CO₂ • Wrocław</div>
            </div>
          </div>

          <nav aria-label="Główne menu">
            <button className="hamburger" aria-expanded="false" aria-controls="navlist" id="btnHamb" ref={btnRef}>☰</button>
            <ul id="navlist" ref={navRef}>
              <li><a href="#oferta">Oferta</a></li>
              <li><a href="#cennik">Cennik</a></li>
              <li><a href="#jak">Jak działa</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#kontakt">Kontakt</a></li>
            </ul>
          </nav>

          <div className="cta">
            <a className="btn" href="tel:+48730496403" aria-label="Zadzwoń">+48 730 496 403</a>
            <a className="btn primary" href="#kontakt">Zamów</a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* --- tu sekcje strony (hero, oferta, cennik, jak, opinie, faq, kontakt) --- */}
        {/* Skopiowane z mojego poprzedniego przykładu. */}
        
        <section id="kontakt" className="reveal" style={{ marginTop: 24 }}>
          <h3>Kontakt i zamówienia</h3>
          <form onSubmit={onSubmit} className="card" style={{ display: 'grid', gap: 12, maxWidth: 640 }}>
            <label>Imię / Nazwa
              <input required name="name" type="text" placeholder="np. Jan Kowalski" />
            </label>
            <label>Email
              <input required name="email" type="email" placeholder="np. jan@domena.pl" />
            </label>
            <label>Telefon (opcjonalnie)
              <input name="tel" type="tel" placeholder="np. 730 496 403" />
            </label>
            <label>Wiadomość
              <textarea required name="message" rows={5} placeholder="Wiadomość / adres / preferowany termin" />
            </label>
            <button className="btn primary" type="submit">Wyślij</button>
            <div aria-live="polite" style={{ color: 'var(--muted)' }}>{formStatus}</div>
          </form>
          <p style={{ marginTop: 10 }}>Wolisz zadzwonić? <a href="tel:+48730496403">+48 730 496 403</a></p>
        </section>
      </main>

      <footer className="reveal" style={{ marginTop: 40, padding: 24, textAlign: 'center', color: 'var(--muted)' }}>
        <small>© <span id="year">{year}</span> SodaExtreme — Wymiana cylindrów CO₂. Wrocław i okolice.</small>
      </footer>
    </div>
  );
}