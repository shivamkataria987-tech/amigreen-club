document.addEventListener('DOMContentLoaded', () => {
  /* --- Sticky Navbar --- */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      // Logo color change
      const logo = navbar.querySelector('.logo');
      if (logo && logo.dataset.text === "white") {
          // If the page needs white logo at top, handled via CSS
      }
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* --- Mobile Menu Toggle --- */
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      hamburger.innerText = navLinks.classList.contains('active') ? '✕' : '☰';
      if(navLinks.classList.contains('active')) {
          navbar.classList.add('scrolled'); // Force solid bg when menu open
      }
    });
  }

  /* --- Scroll Fade-in Animations (Intersection Observer) --- */
  const faders = document.querySelectorAll('.fade-in');
  const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, appearOptions);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
  });

  /* --- Lightbox for Gallery --- */
  const galleryItems = document.querySelectorAll('.gallery-item img');
  if (galleryItems.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.cssText = `
      position: fixed; z-index: 2000; width: 100%; height: 100%; top: 0; left: 0;
      background: rgba(0,0,0,0.9); display: none; justify-content: center; align-items: center;
      cursor: pointer;
    `;
    const lightboxImg = document.createElement('img');
    lightboxImg.style.cssText = 'max-width: 90%; max-height: 90%; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.5);';
    lightbox.appendChild(lightboxImg);
    document.body.appendChild(lightbox);

    galleryItems.forEach(img => {
      img.addEventListener('click', e => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
      });
    });

    lightbox.addEventListener('click', e => {
      if (e.target !== lightboxImg) {
        lightbox.style.display = 'none';
      }
    });
  }

  /* --- Count-up Animation for Stats --- */
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasCounted = false;

  const countUpOptions = {
    threshold: 0.5,
    rootMargin: "0px"
  };

  const countUpObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasCounted) {
        hasCounted = true;
        statNumbers.forEach(stat => {
          const target = +stat.getAttribute('data-target');
          const duration = 2000;
          const increment = target / (duration / 16); // 60fps
          
          let current = 0;
          const updateCount = () => {
            current += increment;
            if (current < target) {
              stat.innerText = Math.ceil(current) + "+";
              requestAnimationFrame(updateCount);
            } else {
              stat.innerText = target + "+";
            }
          };
          updateCount();
        });
        observer.unobserve(entry.target);
      }
    });
  }, countUpOptions);

  if (statNumbers.length > 0) {
    const statsSection = statNumbers[0].closest('.stats-section');
    if (statsSection) {
      countUpObserver.observe(statsSection);
    }
  }

});
