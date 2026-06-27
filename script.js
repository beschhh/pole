document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform =
          entry.target.dataset.transform || 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.about-brand-inner, .lexical-field h2, .zine-cover, .carrier-item, .footer-about-inner').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
  });

  document.querySelectorAll('.word').forEach((word, i) => {
    word.style.opacity = '0';
    word.style.transition = `opacity 0.6s ease ${i * 0.05}s, color 0.3s, transform 0.3s, -webkit-text-stroke 0.3s`;

    const wordObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
        }
      });
    }, { threshold: 0.1 });

    wordObserver.observe(word);
  });
});
