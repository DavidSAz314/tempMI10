document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Ebook form handler
  const ebookForm = document.getElementById('ebookForm');
  const formNote = document.getElementById('formNote');
  if (ebookForm && formNote) {
    ebookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = ebookForm.querySelector('input[type="email"]').value;
      formNote.textContent = `Thank you! We'll send the e-book to ${email} shortly.`;
      ebookForm.reset();
    });
  }

  // Contact form handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.getElementById('contactNote');
      if (note) {
        note.textContent = 'Thank you for your message. We will be in touch soon.';
        contactForm.reset();
      }
    });
  }
});