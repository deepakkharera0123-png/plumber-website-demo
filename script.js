const menuButton=document.querySelector('.menu');const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();

const enquiryForm=document.getElementById('enquiry');
enquiryForm.addEventListener('submit',event=>{
  event.preventDefault();
  if(!enquiryForm.reportValidity()) return;
  const feedback=document.getElementById('feedback');
  feedback.textContent='Thanks — your enquiry details have been entered in this preview.';
  feedback.classList.add('visible');
});


// Scroll reveals: content animates in once as it enters view.
document.documentElement.classList.add('js-motion');
const revealTargets = document.querySelectorAll(
  '.sectionhead, .services article, .aboutgrid > *, .team-head, .team-card, .reviews-head, .review-card, .processhead, .steps article, .faq-head, .faq-grid article, .contactgrid > *'
);
revealTargets.forEach((element, index) => {
  element.classList.add('reveal');
  const delay = index % 4;
  if (delay) element.classList.add(`reveal-delay-${delay}`);
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}
