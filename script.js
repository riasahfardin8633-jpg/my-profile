// Animasi fade-up saat elemen masuk viewport
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');

      // Animasi skill bar saat card terlihat
      const bars = el.target.querySelectorAll('.skill-bar-fill[data-width]');
      bars.forEach(bar => {
        setTimeout(() => {
          bar.style.width = bar.dataset.width;
        }, 200);
      });
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Animasi skill bar jika section sudah terlihat saat halaman pertama kali dimuat
document.querySelectorAll('.skill-bar-fill[data-width]').forEach(bar => {
  const section = bar.closest('.skills');
  if (section) {
    setTimeout(() => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        bar.style.width = bar.dataset.width;
      }
    }, 500);
  }
});