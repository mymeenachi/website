const langButton = document.getElementById('languageSwitch');
let currentLanguage = 'en';

const heroSlides = [
  {
    src: 'media/Feature%20Graphic.png',
    alt: 'MY Meenachi Matrimony Official Feature Graphic',
    en: 'Official Play Store Feature Graphic',
    ta: 'அதிகாரப்பூர்வ பிளே ஸ்டோர் அறிமுகப் படம்'
  },
  {
    src: 'media/YouTube%20Channel%20Banner-1.png',
    alt: 'MY Meenachi Matrimony YouTube Channel Banner 1',
    en: 'Channel Banner · Dark Heritage Edition',
    ta: 'சேனல் பேனர் · பாரம்பரிய பதிப்பு'
  },
  {
    src: 'media/YouTube%20Channel%20Banner-2.png',
    alt: 'MY Meenachi Matrimony YouTube Channel Banner 2',
    en: 'Channel Banner · Royal Maroon Edition',
    ta: 'சேனல் பேனர் · அரச மெரூன் பதிப்பு'
  },
  {
    src: 'media/YouTube%20Channel%20Banner-3.png',
    alt: 'MY Meenachi Matrimony YouTube Channel Banner 3',
    en: 'Channel Banner · Classic Ivory Edition',
    ta: 'சேனல் பேனர் · ஐவரி தங்கப் பதிப்பு'
  }
];

const appScreens = [
  {
    src: 'media/Profile%20Creation%20Flow.png',
    alt: 'MY Meenachi Matrimony Profile Creation Flow Screen',
    en: 'Profile Creation Flow',
    ta: 'சுயவிவர உருவாக்கம்'
  },
  {
    src: 'media/Profile%20Creation%20Flow-1.png',
    alt: 'MY Meenachi Matrimony Photo and Preference Setup Screen',
    en: 'Photo & Preference Setup',
    ta: 'புகைப்படம் & விருப்பங்கள்'
  },
  {
    src: 'media/home-Match%20Feed.png',
    alt: 'MY Meenachi Matrimony Home Match Feed Screen',
    en: 'Home Match Feed',
    ta: 'தினசரி வரன்கள் முகப்பு'
  },
  {
    src: 'media/AI_Matching_Results.png',
    alt: 'MY Meenachi Matrimony AI Matching Results Screen',
    en: 'AI Matching Results',
    ta: 'AI பரிந்துரை பொருத்தங்கள்'
  },
  {
    src: 'media/Jathagam%20Match.png',
    alt: 'MY Meenachi Matrimony Instant Jathagam Match Screen',
    en: 'Instant Jathagam Match',
    ta: 'உடனடி ஜாதகப் பொருத்தம்'
  },
  {
    src: 'media/Chat%20-Contact%20Screen.png',
    alt: 'MY Meenachi Matrimony Secure Chat and Contact Screen',
    en: 'Secure Chat & Contact',
    ta: 'பாதுகாப்பான உரையாடல்'
  }
];

let activeHeroSlide = 0;
let activeAppScreen = 0;

const heroStageImage = document.getElementById('heroStageImage');
const heroStageLabel = document.getElementById('heroStageLabel');
const heroSlideCounter = document.getElementById('heroSlideCounter');
const heroThumbs = [...document.querySelectorAll('[data-hero-slide]')];

function showHeroSlide(index) {
  activeHeroSlide = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[activeHeroSlide];
  heroStageImage.src = slide.src;
  heroStageImage.alt = slide.alt;
  heroStageLabel.dataset.en = slide.en;
  heroStageLabel.dataset.ta = slide.ta;
  heroStageLabel.textContent = slide[currentLanguage];
  heroSlideCounter.textContent = `0${activeHeroSlide + 1} / 0${heroSlides.length}`;
  heroThumbs.forEach((btn, i) => {
    const selected = i === activeHeroSlide;
    btn.classList.toggle('active', selected);
    btn.setAttribute('aria-selected', String(selected));
  });
}

let heroAutoTimer = setInterval(() => showHeroSlide(activeHeroSlide + 1), 5500);

heroThumbs.forEach((btn) => {
  btn.addEventListener('click', () => {
    clearInterval(heroAutoTimer);
    showHeroSlide(Number(btn.dataset.heroSlide));
  });
});

const appActiveScreenEl = document.getElementById('appActiveScreen');
const appScreenTitleEl = document.getElementById('appScreenTitle');
const appScreenCountEl = document.getElementById('appScreenCount');
const appFeatureBtns = [...document.querySelectorAll('.app-feature-btn')];
const appStripCards = [...document.querySelectorAll('.app-strip-card')];

function showAppScreen(index) {
  activeAppScreen = (index + appScreens.length) % appScreens.length;
  const screen = appScreens[activeAppScreen];
  appActiveScreenEl.src = screen.src;
  appActiveScreenEl.alt = screen.alt;
  appScreenTitleEl.dataset.en = screen.en;
  appScreenTitleEl.dataset.ta = screen.ta;
  appScreenTitleEl.textContent = screen[currentLanguage];
  appScreenCountEl.textContent = `0${activeAppScreen + 1} / 0${appScreens.length}`;

  appFeatureBtns.forEach((btn, i) => {
    const selected = i === activeAppScreen;
    btn.classList.toggle('active', selected);
    btn.setAttribute('aria-selected', String(selected));
  });

  appStripCards.forEach((card, i) => {
    card.classList.toggle('active', i === activeAppScreen);
  });
}

document.querySelectorAll('[data-app-index]').forEach((el) => {
  el.addEventListener('click', () => showAppScreen(Number(el.dataset.appIndex)));
});

document.getElementById('appPrevBtn').addEventListener('click', () => showAppScreen(activeAppScreen - 1));
document.getElementById('appNextBtn').addEventListener('click', () => showAppScreen(activeAppScreen + 1));

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === 'ta' ? 'ta' : 'en';
  document.querySelectorAll('[data-en][data-ta]').forEach((element) => {
    const value = element.dataset[language];
    if (value !== undefined) element.innerHTML = value;
  });
  langButton.textContent = language === 'en' ? 'தமிழ்' : 'English';
}

langButton.addEventListener('click', () => setLanguage(currentLanguage === 'en' ? 'ta' : 'en'));

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

function closeNav() {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

// Lightbox modal for full-size viewing
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightboxCaption.textContent = alt || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

document.querySelectorAll('img[data-lightbox="true"]').forEach((img) => {
  img.addEventListener('click', () => openLightbox(img.src, img.alt));
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLightbox();
    closeNav();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
