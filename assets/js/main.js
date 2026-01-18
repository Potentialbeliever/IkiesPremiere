// Mobile nav toggle
const btn = document.querySelector('[data-menu-btn]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
if (btn && mobileMenu) btn.addEventListener('click', () => mobileMenu.classList.toggle('open'));

// WhatsApp Quote Form (Contact page)
function encode(str){ return encodeURIComponent(str || ""); }
const quoteForm = document.querySelector('#quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = quoteForm.querySelector('[name="name"]').value.trim();
    const phone = quoteForm.querySelector('[name="phone"]').value.trim();
    const date = quoteForm.querySelector('[name="date"]').value.trim();
    const location = quoteForm.querySelector('[name="location"]').value.trim();
    const guests = quoteForm.querySelector('[name="guests"]').value.trim();
    const items = quoteForm.querySelector('[name="items"]').value.trim();
    const msg =
`Hello IKIES Premium Rental Services,
I want to request a quote.

Name: ${name}
Phone: ${phone}
Event Date: ${date}
Event Location: ${location}
Estimated Guests: ${guests}
Items Needed: ${items}`;
    window.open(`https://wa.me/233246570619?text=${encode(msg)}`, '_blank');
  });
}
