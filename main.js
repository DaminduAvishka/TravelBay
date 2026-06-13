gsap.registerPlugin(ScrollTrigger);

/* ── TRIP DATA ── */
const trips = [
  { img:'images/dest_santorini.png', region:'Europe · Greece', title:'Santorini Hideaway',
    desc:'Perched on the volcanic caldera of Santorini, this journey immerses you in the island\'s mythic beauty — breathtaking sunsets, intimate caldera-view suites, and curated culinary experiences.',
    highlights:['Private Yacht Charter','Cave Suite Accommodation','Caldera Dinner','Sunset Oia Walk','Wine Tasting'],
    duration:'7 Nights', price:'From $4,800 / person', group:'2–8 guests' },
  { img:'images/dest_maldives.png', region:'Asia · Maldives', title:'Maldives Serenity',
    desc:'Escape to your own private world above the turquoise lagoon. Our Maldives journey places you in an overwater villa where the ocean is your floor and the stars your ceiling.',
    highlights:['Overwater Villa','Snorkelling & Diving','Bioluminescent Nights','Private Chef','Spa Rituals'],
    duration:'8 Nights', price:'From $6,200 / person', group:'2–4 guests' },
  { img:'images/dest_japan.png', region:'Asia · Japan', title:'Kyoto Blossom',
    desc:'Walk through corridors of pale pink sakura, participate in a private tea ceremony at a centuries-old temple, and rest in an exclusive ryokan — Japan\'s most refined traditions, yours alone.',
    highlights:['Private Temple Access','Kaiseki Dining','Ryokan Stay','Tea Ceremony','Bullet Train Journey'],
    duration:'10 Nights', price:'From $5,400 / person', group:'2–6 guests' },
  { img:'images/dest_safari.png', region:'Africa · Tanzania', title:'Serengeti Safari',
    desc:'Witness one of Earth\'s greatest spectacles from a position of extraordinary privilege. Private game drives, a mobile camp that follows the migration, and sundowners on the open plains.',
    highlights:['Private Game Drives','Migration Viewing','Luxury Tented Camp','Bush Dining','Hot Air Balloon'],
    duration:'9 Nights', price:'From $7,900 / person', group:'2–8 guests' },
  { img:'images/dest_patagonia.png', region:'South America · Chile', title:'Patagonia Wilderness',
    desc:'At the edge of the world, Torres del Paine rises in magnificent silence. This expedition blends remote trekking, glacial exploration, and nights at an exclusive estancia under a sea of stars.',
    highlights:['Torres del Paine Trek','Glacier Hike','Private Estancia','Kayaking','Wildlife Encounters'],
    duration:'11 Nights', price:'From $5,100 / person', group:'2–10 guests' }
];

/* ── PRELOADER ── */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  const preLine = document.querySelector('.pre-line');
  gsap.to(preLine, { width: '120px', duration: 1.2, ease: 'power2.out', onComplete: () => {
    gsap.to(preloader, { opacity: 0, duration: 0.6, delay: 0.3, onComplete: () => {
      preloader.style.display = 'none';
      initHeroAnim();
    }});
  }});
});

/* ── HERO ENTRANCE ── */
function initHeroAnim() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to('#heroTitle',   { opacity: 1, y: 0, duration: 1, delay: 0.2 })
    .to('#heroSub',     { opacity: 1, y: 0, duration: 0.9 }, '-=0.7')
    .to('#heroBtns',    { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
    .to('#heroStats',   { opacity: 1, duration: 0.7 }, '-=0.5');
}

/* ── NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── MOBILE MENU ── */
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;
burger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  burger.querySelectorAll('span')[0].style.transform = menuOpen ? 'rotate(45deg) translate(4px,4px)' : '';
  burger.querySelectorAll('span')[1].style.transform = menuOpen ? 'rotate(-45deg) translate(4px,-4px)' : '';
});
mobileMenu.querySelectorAll('.mm-link').forEach(l => l.addEventListener('click', () => {
  menuOpen = false; mobileMenu.classList.remove('open');
  burger.querySelectorAll('span')[0].style.transform = '';
  burger.querySelectorAll('span')[1].style.transform = '';
}));

/* ── HERO PARALLAX ── */
gsap.to('#heroBg', {
  yPercent: 30,
  ease: 'none',
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
});

/* ── PARALLAX SECTION ── */
gsap.to('#parallaxImg', {
  yPercent: 25,
  ease: 'none',
  scrollTrigger: { trigger: '.parallax-section', start: 'top bottom', end: 'bottom top', scrub: true }
});

/* ── REVEAL BLOCKS ── */
document.querySelectorAll('.reveal-block').forEach(el => {
  ScrollTrigger.create({
    trigger: el, start: 'top 85%',
    onEnter: () => el.classList.add('visible')
  });
});

/* ── DESTINATION CARDS REVEAL ── */
document.querySelectorAll('.dest-card').forEach(card => {
  ScrollTrigger.create({
    trigger: card, start: 'top 88%',
    onEnter: () => card.classList.add('visible')
  });
});

/* ── TRIP MODAL ── */
function openTrip(id) {
  const t = trips[id];
  document.getElementById('modalImg').src = t.img;
  document.getElementById('modalImg').alt = t.title;
  document.getElementById('modalRegion').textContent = t.region;
  document.getElementById('modalTitle').textContent = t.title;
  document.getElementById('modalDesc').textContent = t.desc;
  document.getElementById('modalDur').textContent = t.duration;
  document.getElementById('modalPrice').textContent = t.price;
  document.getElementById('modalGroup').textContent = t.group;
  const hl = document.getElementById('modalHighlights');
  hl.innerHTML = t.highlights.map(h => `<span>${h}</span>`).join('');
  document.getElementById('modalBg').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeTrip() {
  document.getElementById('modalBg').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTrip(); });

/* ── FORM ── */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('formSubmitBtn');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById('customForm').style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
  }, 1200);
}
function resetForm() {
  document.getElementById('customForm').reset();
  document.getElementById('customForm').style.display = 'block';
  document.getElementById('formSuccess').classList.remove('show');
  document.getElementById('formSubmitBtn').textContent = 'Send My Request →';
  document.getElementById('formSubmitBtn').disabled = false;
}

/* ── TESTIMONIALS SLIDER ── */
const track = document.getElementById('testiTrack');
const dotsWrap = document.getElementById('testiDots');
let current = 0;
const total = track.children.length;

dotsWrap.innerHTML = '';
for (let i = 0; i < total; i++) {
  const b = document.createElement('button');
  if (i === 0) b.classList.add('active');
  b.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(b);
}

function goTo(idx) {
  current = idx;
  const slideW = track.children[0].offsetWidth;
  track.style.transform = `translateX(-${idx * slideW}px)`;
  dotsWrap.querySelectorAll('button').forEach((b, i) => b.classList.toggle('active', i === idx));
}

let autoSlide = setInterval(() => goTo((current + 1) % total), 5000);
const sliderContainer = track.parentElement;
sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlide));
sliderContainer.addEventListener('mouseleave', () => { autoSlide = setInterval(() => goTo((current + 1) % total), 5000); });

window.addEventListener('resize', () => {
  const slideW = track.children[0].offsetWidth;
  track.style.transform = `translateX(-${current * slideW}px)`;
});

/* ── SECTION TITLE ANIMATIONS ── */
gsap.utils.toArray('.section-title').forEach(el => {
  gsap.from(el, {
    opacity: 0, y: 30, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 85%' }
  });
});

/* ── NUMBER COUNTER ── */
function animateCounter(el, target) {
  let start = 0;
  const suffix = target.replace(/[0-9,]/g, '');
  const num = parseInt(target.replace(/\D/g, ''));
  const step = num / 60;
  const timer = setInterval(() => {
    start += step;
    if (start >= num) { el.textContent = target; clearInterval(timer); return; }
    el.textContent = Math.floor(start).toLocaleString() + suffix;
  }, 16);
}
ScrollTrigger.create({
  trigger: '#heroStats', start: 'top 80%',
  onEnter: () => {
    document.querySelectorAll('.stat-n').forEach(el => {
      animateCounter(el, el.textContent);
    });
  }, once: true
});
