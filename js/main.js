// 1. Efecto 3D Tilt + luz en tarjetas de proyectos
document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  });
});

// 2. Animación Reveal al hacer scroll
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// 3. Copiar correo al portapapeles con confirmación visual
const copyBtn = document.getElementById('copy-email-btn');
const copyText = document.getElementById('copy-email-text');
if (copyBtn && copyText) {
  let resetTimer = null;
  copyBtn.addEventListener('click', async () => {
    const email = 'rideralbertodiaz1210@gmail.com';
    const dict = window.PORTFOLIO_I18N ? window.PORTFOLIO_I18N.getCurrentDict() : null;
    try {
      await navigator.clipboard.writeText(email);
      copyText.textContent = dict ? dict.copy_copied : '¡Copiado! ✓';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        const latestDict = window.PORTFOLIO_I18N ? window.PORTFOLIO_I18N.getCurrentDict() : null;
        copyText.textContent = latestDict ? latestDict.copy_email : 'Copiar correo';
      }, 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}