// ---- mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const tabs = document.getElementById('tabs');
navToggle.addEventListener('click', () => {
  const open = tabs.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
tabs.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => tabs.classList.remove('open'));
});

// ---- active tab highlight on scroll ----
const sections = document.querySelectorAll('section[id]');
const tabLinks = document.querySelectorAll('#tabs a');
const setActiveTab = () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.id;
  });
  tabLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
};
window.addEventListener('scroll', setActiveTab);
setActiveTab();

// ---- reveal-on-scroll ----
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// ---- footer year ----
document.getElementById('year').textContent = new Date().getFullYear();
