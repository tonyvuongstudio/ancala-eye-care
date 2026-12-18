document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
      mobileMenu.hidden = isOpen;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        mobileMenu.hidden = true;
      });
    });
  }

  const form = document.getElementById('appointment-form');
  const errorBox = document.getElementById('form-error');
  const successBox = document.getElementById('form-success');
  const successMessage = document.getElementById('form-success-message');
  const resetBtn = document.getElementById('reset-form-btn');

  if (form && errorBox && successBox && successMessage) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const fullName = form.fullName.value.trim();
      const phoneNumber = form.phoneNumber.value.trim();
      const service = form.service.value.trim();

      if (!fullName || !phoneNumber || !service) {
        errorBox.textContent = 'Please complete your full name, phone number, and desired service so our team can contact you.';
        errorBox.hidden = false;
        return;
      }

      const digits = phoneNumber.replace(/\D/g, '');
      if (digits.length < 7) {
        errorBox.textContent = 'Please enter a valid phone number so our Scottsdale office can confirm your visit.';
        errorBox.hidden = false;
        return;
      }

      errorBox.hidden = true;
      form.hidden = true;
      successMessage.textContent = `Thank you, ${fullName}. We have received your request for ${service} and will call you at ${phoneNumber} during office hours to confirm your appointment. For immediate assistance, please call (480) 451-4519.`;
      successBox.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        form.hidden = false;
        successBox.hidden = true;
        errorBox.hidden = true;
      });
    }
  }
});
