import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { favoriteItems, galleryImages, menuItems } from './data';

const navLinks = ['Home', 'About', 'Menu', 'Specials', 'Gallery', 'Testimonials', 'Contact'];
const whatsappUrl = 'https://wa.me/923118490931?text=Hello%20Cafe-D!%20I%20would%20like%20to%20place%20an%20order.';
const fallbackImage = 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=900';

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

function SafeImage({ src, fallback = fallbackImage, alt, className }) {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        if (event.currentTarget.src !== fallback) {
          event.currentTarget.src = fallback;
        }
      }}
    />
  );
}

function Logo({ light = false }) {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Cafe-D home">
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
        <path d="M13 20h19v9a8 8 0 0 1-8 8h-3a8 8 0 0 1-8-8v-9Z" stroke={light ? '#F9F6F2' : '#7B4F2C'} strokeWidth="2.4" />
        <path d="M32 23h3.5a4.5 4.5 0 0 1 0 9H32" stroke={light ? '#F9F6F2' : '#7B4F2C'} strokeWidth="2.4" />
        <path d="M17 14c-1.5-2 .8-3 .1-5M24 14c-1.5-2 .8-3 .1-5M31 14c-1.5-2 .8-3 .1-5" stroke={light ? '#E9D8C3' : '#C68B59'} strokeWidth="2" strokeLinecap="round" />
        <path d="M10 39h27" stroke={light ? '#E9D8C3' : '#C68B59'} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <span className={`font-display text-2xl font-bold ${light ? 'text-white' : 'text-[#7B4F2C]'}`}>Cafe-D</span>
    </a>
  );
}

function SectionTitle({ eyebrow, title, copy }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="mx-auto mb-12 max-w-2xl text-center">
      <span className="text-sm font-semibold uppercase tracking-[0.28em] text-[#C68B59]">{eyebrow}</span>
      <h2 className="font-display mt-3 text-4xl font-bold text-[#2F2F2F] md:text-5xl">{title}</h2>
      {copy && <p className="mt-4 leading-8 text-[#655B53]">{copy}</p>}
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F6F2]/95 shadow-[0_10px_35px_rgba(123,79,44,0.11)] backdrop-blur-xl' : 'bg-transparent'}`}>
      <nav className="container flex h-20 items-center justify-between px-5">
        <Logo />
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-semibold text-[#3E3833] transition hover:text-[#7B4F2C]">
              {link}
            </a>
          ))}
          <a href={whatsappUrl} className="btn-ripple rounded-full bg-[#8B5E3C] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B5E3C]/20 transition hover:bg-[#6E4728]">
            Order Now
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="rounded-full border border-[#E9D8C3] bg-white/70 p-3 lg:hidden" aria-label="Toggle navigation" aria-expanded={open}>
          <span className="block h-0.5 w-6 bg-[#7B4F2C]"></span>
          <span className="mt-1.5 block h-0.5 w-6 bg-[#7B4F2C]"></span>
          <span className="mt-1.5 block h-0.5 w-6 bg-[#7B4F2C]"></span>
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mx-5 mb-4 rounded-2xl border border-[#E9D8C3] bg-white p-4 shadow-xl lg:hidden">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-semibold text-[#3E3833] hover:bg-[#F9F6F2]">
                {link}
              </a>
            ))}
            <a href={whatsappUrl} className="mt-2 block rounded-full bg-[#8B5E3C] px-5 py-3 text-center font-semibold text-white">Order Now</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-20 pt-32 md:pt-40">
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-[#E9D8C3]/60 blur-3xl"></div>
      <div className="container grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.span variants={fadeUp} className="inline-flex rounded-full border border-[#E9D8C3] bg-white/70 px-5 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-[#7B4F2C] shadow-sm">
            Premium Coffee
          </motion.span>
          <motion.h1 variants={fadeUp} className="font-display mt-6 max-w-2xl text-5xl font-extrabold leading-[1.05] text-[#2F2F2F] md:text-7xl">
            Every Cup Has A Story
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-9 text-[#5F554D]">
            Cafe-D blends carefully roasted beans, fresh bakery favorites, and a relaxed neighborhood mood into a warm cafe experience made for slow mornings and good conversations.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#menu" className="btn-ripple rounded-full bg-[#8B5E3C] px-8 py-4 text-center font-semibold text-white shadow-xl shadow-[#8B5E3C]/20 transition hover:bg-[#6E4728]">Explore Menu</a>
            <a href={whatsappUrl} className="rounded-full border border-[#C68B59]/50 bg-white px-8 py-4 text-center font-semibold text-[#7B4F2C] shadow-sm transition hover:border-[#7B4F2C] hover:bg-[#FFF8F0]">Order on WhatsApp</a>
          </motion.div>
        </motion.div>
        <motion.div animate={{ y: [0, -16, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="relative">
          <div className="absolute -left-6 bottom-8 z-10 rounded-2xl border border-white/70 bg-white/80 p-5 shadow-2xl backdrop-blur-md">
            <p className="text-sm font-semibold text-[#7B4F2C]">Freshly brewed</p>
            <p className="font-display text-3xl font-bold text-[#2F2F2F]">Daily</p>
          </div>
          <SafeImage className="h-[28rem] w-full rounded-[2rem] object-cover shadow-2xl shadow-[#7B4F2C]/20 sm:h-[34rem]" src="https://images.pexels.com/photos/373639/pexels-photo-373639.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Barista pouring coffee into a cup" />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const highlights = [
    ['Fresh Coffee', 'Small batches brewed for bold aroma and smooth finish.'],
    ['Premium Beans', 'Selected beans roasted to suit espresso and milk drinks.'],
    ['Cozy Environment', 'Warm lighting, soft seating, and a calm cafe rhythm.'],
  ];
  return (
    <section id="about" className="section-pad">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <SafeImage className="h-[24rem] w-full rounded-[1.5rem] object-cover shadow-xl sm:h-[30rem]" src="https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=1200" fallback="https://images.pexels.com/photos/2079438/pexels-photo-2079438.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Cafe-D inspired cozy cafe interior" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-[#C68B59]">Our Story</span>
          <h2 className="font-display mt-3 text-4xl font-bold md:text-5xl">A warm corner for coffee, comfort, and craft.</h2>
          <p className="mt-5 leading-8 text-[#655B53]">
            Cafe-D was created for people who notice the details: the first aroma from a fresh grind, a dessert plated with care, and a table that feels easy to return to. Every visit is shaped around honest flavors and attentive hospitality.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-[#EFE4D8] bg-white p-5 shadow-sm">
                <svg viewBox="0 0 48 48" className="mb-4 h-10 w-10" fill="none" aria-hidden="true">
                  <circle cx="24" cy="24" r="18" fill="#E9D8C3" />
                  <path d="M16 25c5-1 8-5 9-11 5 4 7 9 6 14-1 5-5 8-10 7-4-.8-6.5-4.5-5-10Z" stroke="#7B4F2C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#655B53]">{text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Menu() {
  const categories = ['All', 'Coffee', 'Tea', 'Desserts', 'Fast Food', 'Cold Drinks'];
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? menuItems : menuItems.filter((item) => item.category === active);

  return (
    <section id="menu" className="section-pad bg-white/45">
      <div className="container">
        <SectionTitle eyebrow="Cafe Menu" title="Fresh favorites, served with polish." copy="Filter by mood, then order your pick directly from Cafe-D." />
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button key={category} onClick={() => setActive(category)} className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${active === category ? 'border-[#8B5E3C] bg-[#8B5E3C] text-white' : 'border-[#E9D8C3] bg-white text-[#655B53] hover:border-[#C68B59]'}`}>
              {category}
            </button>
          ))}
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article layout variants={fadeUp} exit={{ opacity: 0, scale: 0.96 }} key={item.name} className="overflow-hidden rounded-2xl border border-[#EFE4D8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <SafeImage className="h-44 w-full object-cover sm:h-48" src={item.image} alt={item.name} />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-bold sm:text-2xl">{item.name}</h3>
                    <span className="shrink-0 font-bold text-[#7B4F2C]">{item.price}</span>
                  </div>
                  <p className="mt-3 min-h-14 text-sm leading-6 text-[#655B53]">{item.description}</p>
                  <a href={whatsappUrl} className="mt-5 inline-flex rounded-full bg-[#F3E7DA] px-5 py-2.5 text-sm font-semibold text-[#7B4F2C] transition hover:bg-[#8B5E3C] hover:text-white">Order Button</a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Specials() {
  const offers = [
    ['Buy 1 Get 1 Coffee', 'Share a crafted latte every weekday from 4 PM to 6 PM.'],
    ['Weekend Breakfast', 'Fresh eggs, toast, coffee, and a bright start for two.'],
    ['Family Deals', 'Burgers, desserts, and cold drinks bundled for easy evenings.'],
  ];
  return (
    <section id="specials" className="section-pad">
      <div className="container">
        <SectionTitle eyebrow="Special Offers" title="Little reasons to linger longer." />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-6 lg:grid-cols-3">
          {offers.map(([title, text], index) => (
            <motion.article variants={fadeUp} whileHover={{ y: -8, scale: 1.015 }} key={title} className="rounded-2xl border border-[#EFE4D8] bg-white p-8 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E9D8C3] font-display text-xl font-bold text-[#7B4F2C]">0{index + 1}</span>
              <h3 className="font-display mt-8 text-3xl font-bold">{title}</h3>
              <p className="mt-4 leading-8 text-[#655B53]">{text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FavoritesCarousel() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % favoriteItems.length), 3600);
    return () => clearInterval(timer);
  }, []);
  const visible = useMemo(() => [0, 1, 2].map((offset) => favoriteItems[(index + offset) % favoriteItems.length]), [index]);

  return (
    <section className="section-pad bg-[#F3E7DA]/55">
      <div className="container">
        <SectionTitle eyebrow="Customer Favorites" title="Most-loved plates and pours." />
        <div className="relative overflow-hidden">
          <motion.div key={index} initial={{ opacity: 0, x: 70 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }} className="grid gap-6 md:grid-cols-3">
            {visible.map((item) => (
              <article key={item.name} className="rounded-2xl border border-white bg-white p-4 shadow-sm">
                <SafeImage className="h-52 w-full rounded-xl object-cover sm:h-56" src={item.image} alt={item.name} />
                <div className="p-3">
                  <h3 className="font-display text-2xl font-bold">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#655B53]">{item.description}</p>
                  <p className="mt-4 font-bold text-[#7B4F2C]">{item.price}</p>
                </div>
              </article>
            ))}
          </motion.div>
          <div className="mt-8 flex justify-center gap-3">
            <button onClick={() => setIndex((index - 1 + favoriteItems.length) % favoriteItems.length)} className="h-11 w-11 rounded-full border border-[#DCC7B0] bg-white font-bold text-[#7B4F2C]" aria-label="Previous favorite">‹</button>
            <button onClick={() => setIndex((index + 1) % favoriteItems.length)} className="h-11 w-11 rounded-full border border-[#DCC7B0] bg-white font-bold text-[#7B4F2C]" aria-label="Next favorite">›</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="section-pad">
      <div className="container">
        <SectionTitle eyebrow="Gallery" title="A glimpse inside Cafe-D." />
        <div className="masonry">
          {galleryImages.map((image, index) => (
            <motion.figure initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} key={image.src} className="overflow-hidden rounded-2xl border border-[#EFE4D8] bg-white shadow-sm">
              <SafeImage className={`w-full object-cover transition duration-500 hover:scale-105 ${index % 2 ? 'h-80' : 'h-64'}`} src={image.src} alt={image.alt} />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    ['Ayesha Khan', 'The latte was silky, the staff were thoughtful, and the whole place felt calm without being quiet.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85'],
    ['Bilal Ahmed', 'Cafe-D has become our weekend breakfast spot. Consistent food, lovely coffee, and a genuinely cozy room.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85'],
    ['Sara Malik', 'Their desserts taste fresh and the presentation is beautiful. It feels premium without feeling formal.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85'],
  ];
  return (
    <section id="testimonials" className="section-pad bg-white/50">
      <div className="container">
        <SectionTitle eyebrow="Testimonials" title="Kind words from regulars." />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-6 lg:grid-cols-3">
          {testimonials.map(([name, review, image]) => (
            <motion.article variants={fadeUp} key={name} className="rounded-2xl border border-[#EFE4D8] bg-white p-7 shadow-sm">
              <div className="flex items-center gap-4">
                <img className="h-16 w-16 rounded-full object-cover" src={image} alt={name} />
                <div>
                  <h3 className="font-display text-xl font-bold">{name}</h3>
                  <p className="text-sm text-[#C68B59]">Verified Guest</p>
                </div>
              </div>
              <p className="mt-6 leading-8 text-[#655B53]">“{review}”</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div initial={{ opacity: 0, x: -35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl bg-[#7B4F2C] p-8 text-white shadow-xl">
          <Logo light />
          <h2 className="font-display mt-10 text-4xl font-bold">Visit Cafe-D or send us a note.</h2>
          <div className="mt-8 space-y-5 text-[#F9F6F2]">
            <p><strong className="text-white">Address:</strong> Cafe-D, Main Boulevard, Pakistan</p>
            <p><strong className="text-white">Phone:</strong> 03118490931</p>
            <p><strong className="text-white">Working Hours:</strong> 9:00 AM - 12:00 AM</p>
            <p><strong className="text-white">Email:</strong> hello@cafe-d.com</p>
          </div>
        </motion.div>
        <motion.form onSubmit={(event) => event.preventDefault()} initial={{ opacity: 0, x: 35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl border border-[#EFE4D8] bg-white p-8 shadow-sm">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-[#655B53]">Name<input className="mt-2 w-full rounded-xl border border-[#E9D8C3] px-4 py-3 outline-none focus:border-[#8B5E3C]" name="name" type="text" autoComplete="name" /></label>
            <label className="block text-sm font-semibold text-[#655B53]">Phone<input className="mt-2 w-full rounded-xl border border-[#E9D8C3] px-4 py-3 outline-none focus:border-[#8B5E3C]" name="phone" type="tel" autoComplete="tel" /></label>
            <label className="block text-sm font-semibold text-[#655B53] sm:col-span-2">Email<input className="mt-2 w-full rounded-xl border border-[#E9D8C3] px-4 py-3 outline-none focus:border-[#8B5E3C]" name="email" type="email" autoComplete="email" /></label>
            <label className="block text-sm font-semibold text-[#655B53] sm:col-span-2">Message<textarea className="mt-2 min-h-36 w-full resize-y rounded-xl border border-[#E9D8C3] px-4 py-3 outline-none focus:border-[#8B5E3C]" name="message"></textarea></label>
          </div>
          <button className="btn-ripple mt-6 rounded-full bg-[#8B5E3C] px-8 py-4 font-semibold text-white transition hover:bg-[#6E4728]" type="submit">Send Message</button>
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2F2F2F] px-5 py-12 text-[#F9F6F2]">
      <div className="container grid gap-8 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#E9D8C3]">Premium coffee, fresh comfort food, and a warm cafe mood at Cafe-D.</p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold">Quick Links</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-[#E9D8C3]">
            {navLinks.slice(0, 6).map((link) => <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-white">{link}</a>)}
          </div>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold">Opening Hours</h3>
          <p className="mt-4 text-sm text-[#E9D8C3]">Monday - Sunday</p>
          <p className="mt-2 text-lg font-semibold">9:00 AM - 12:00 AM</p>
        </div>
      </div>
      <p className="container mt-10 border-t border-white/10 pt-6 text-sm text-[#D8C2AA]">© 2026 Cafe-D. All rights reserved.</p>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <a href={whatsappUrl} className="fixed bottom-6 right-6 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-[#25D366] shadow-2xl shadow-[#25D366]/30 transition hover:scale-105" aria-label="Order on WhatsApp">
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" aria-hidden="true">
        <path fill="#fff" d="M16 3.5A12.4 12.4 0 0 0 5.4 22.3L4 28.5l6.3-1.5A12.4 12.4 0 1 0 16 3.5Zm0 22.7c-2 0-3.9-.6-5.5-1.6l-.4-.3-3.1.8.8-3-.3-.5A10.2 10.2 0 1 1 16 26.2Zm5.8-7.6c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-1.8-.9-3-1.6-4.2-3.7-.3-.5.3-.5.9-1.7.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.4-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.5c.2.2 2.4 3.7 5.8 5.2 2.2 1 3.1 1 4.2.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.5Z" />
      </svg>
    </a>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Specials />
        <FavoritesCarousel />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
