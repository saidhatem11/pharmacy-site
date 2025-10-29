// ====== Smooth Scrolling for Navigation Links ======
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 70, // offset for fixed navbar
          behavior: 'smooth'
        });
      }
    }
  });
});

// ====== Highlight Active Section on Scroll ======
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 80; // offset for navbar
  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.navbar-nav .nav-link[href="#${section.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });

  // Show/Hide Back-to-Top Button
  if (scrollPos > 500) {
    backToTopBtn.style.display = 'flex';
  } else {
    backToTopBtn.style.display = 'none';
  }
});

// ====== Scroll Animations ======
const scrollElements = document.querySelectorAll('.section-about, .section-products, .section-offers');

const elementInView = (el, offset = 0) => {
  const elementTop = el.getBoundingClientRect().top;
  return elementTop <= (window.innerHeight - offset);
};

const displayScrollElement = (element) => {
  element.classList.add('scrolled');
};

const hideScrollElement = (element) => {
  element.classList.remove('scrolled');
};

const handleScrollAnimation = () => {
  scrollElements.forEach(el => {
    if (elementInView(el, 150)) {
      displayScrollElement(el);
    } else {
      hideScrollElement(el);
    }
  });
};

window.addEventListener('scroll', () => {
  handleScrollAnimation();
});

// ====== Back-to-Top Button ======
const backToTopBtn = document.createElement('div');
backToTopBtn.innerHTML = '<i class="fa-solid fa-angle-up"></i>';
backToTopBtn.id = 'backToTop';
backToTopBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: var(--color-primary);
  color: #fff;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  justify-content: center;
  align-items: center;
  display: none;
  cursor: pointer;
  z-index: 999;
  box-shadow: var(--shadow-lg);
`;
document.body.appendChild(backToTopBtn);

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

