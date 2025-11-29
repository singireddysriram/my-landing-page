// ================================
// Clove Dental Landing Page JS
// ================================

document.addEventListener('DOMContentLoaded', () => {

  // -------- Smooth Scroll to Appointment Form --------
  const scrollButtons = document.querySelectorAll('.btn-primary');

  scrollButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const formSection = document.querySelector('.appointment');
      formSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // -------- Form Validation --------
  const form = document.querySelector('.appointment-form');

  form.addEventListener('submit', function(e) {
    e.preventDefault(); // prevent default form submission

    const name = form.querySelector('input[placeholder="Name"]').value.trim();
    const mobile = form.querySelector('input[placeholder="Mobile Number"]').value.trim();

    if (name === '' || mobile === '') {
      alert('Please fill in all required fields.');
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    alert('Thank you! Your appointment request has been submitted.');
    form.reset();
  });

  // -------- Treatment Cards Hover Animation --------
  const cards = document.querySelectorAll('.treatment-card');

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'scale(1.05)';
      card.style.transition = 'transform 0.3s';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'scale(1)';
    });
  });

  // -------- Back to Top Button --------
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTop.style.display = 'block';
    } else {
      backToTop.style.display = 'none';
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
