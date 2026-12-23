import { defineMiddleware } from 'astro:middleware';
import { journeys } from './data/journeys.js';

const journeyMenu = journeys.map((journey) => `<a href="/journeys/${journey.slug}">${journey.name}</a>`).join('');

const whatsappMessage = "Hello. I'm interested in the...";
const whatsappLink = `https://wa.me/6581381356?text=${encodeURIComponent(whatsappMessage).replaceAll("'", '%27')}`;

const footerMarkup = `
  <footer class="site-footer" data-site-footer>
    <div class="site-footer-inner">
      <div class="site-footer-about">
        <a class="site-footer-logo" href="/"><img src="/Feels-Like-Om-Logo-Line.png" alt="Feels Like Om" width="1920" height="466" loading="lazy" /></a>
        <p>Place-based immersions <span>in Yuksom, Sikkim</span></p>
      </div>
      <nav class="site-footer-links" aria-label="Footer">
        <a href="/about/our-stories">About</a>
        <a href="/journeys">Journeys</a>
        <a href="/reflections">Reflections</a>
        <a href="/contact">Contact</a>
      </nav>
      <div class="site-footer-connect">
        <div class="site-footer-icons">
          <a href="${whatsappLink}" target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" title="WhatsApp">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 20.8l1.3-4.6a9 9 0 1 1 3.4 3.3z"></path><path d="M8.7 7.6c.3-.3.8-.3 1 .1l.8 1.7c.1.3.1.6-.1.8l-.6.8a6.6 6.6 0 0 0 3.2 3.2l.8-.6c.2-.2.5-.2.8-.1l1.7.8c.4.2.4.7.1 1-.7.9-1.7 1.3-2.7 1-3.1-.8-5.2-2.9-6-6-.3-1 .1-2 1-2.7z"></path></svg>
          </a>
          <a href="mailto:info.feelslikeom@gmail.com" aria-label="Email info.feelslikeom@gmail.com" title="Email">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.8" y="5" width="18.4" height="14" rx="2"></rect><path d="M3.4 6.5L12 13l8.6-6.5"></path></svg>
          </a>
          <a href="https://www.instagram.com/feelslikeom/" target="_blank" rel="noopener noreferrer" aria-label="Feels Like Om on Instagram" title="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4.2"></circle><circle cx="17.4" cy="6.7" r=".7" fill="currentColor" stroke="none"></circle></svg>
          </a>
        </div>
        <button class="site-footer-join" type="button" aria-haspopup="dialog" data-community-open>Join the community</button>
      </div>
      <p class="site-footer-legal">© Feels Like Om · <a href="/journeys/the-flagship#details">Booking terms</a> · <a href="/privacy">Privacy</a></p>
    </div>
  </footer>
  <dialog class="community-dialog" aria-labelledby="community-dialog-title" data-community-dialog>
    <button class="community-dialog-close" type="button" aria-label="Close" data-community-close>×</button>
    <h2 id="community-dialog-title">Join the community</h2>
    <p>Stay in touch to hear about community updates and future journeys.</p>
    <form name="community-signup" method="POST" data-netlify="true" data-community-signup-form>
      <input type="hidden" name="form-name" value="community-signup" />
      <input id="community-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="Your email address" aria-label="Your email address" required autofocus />
      <button type="submit">Stay in the loop</button>
    </form>
    <p class="community-dialog-note" data-community-signup-note aria-live="polite"></p>
  </dialog>
  <script>
    (() => {
      const form = document.querySelector('[data-community-signup-form]');
      if (!form || form.dataset.ready === 'true') return;
      form.dataset.ready = 'true';

      const dialog = document.querySelector('[data-community-dialog]');
      document.querySelector('[data-community-open]')?.addEventListener('click', () => {
        document.querySelector('[data-community-signup-note]').textContent = '';
        dialog.showModal();
      });
      document.querySelector('[data-community-close]')?.addEventListener('click', () => dialog.close());
      dialog?.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const box = dialog.getBoundingClientRect();
        const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
        if (!inside) dialog.close();
      });

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const email = form.querySelector('input[type="email"]');
        const button = form.querySelector('button[type="submit"]');
        const note = document.querySelector('[data-community-signup-note]');
        if (!email?.checkValidity()) {
          email?.reportValidity();
          return;
        }

        const originalButton = button?.innerHTML;
        if (button) {
          button.disabled = true;
          button.textContent = 'Joining...';
        }
        if (note) note.textContent = '';

        try {
          const formData = new FormData(form);
          const response = await fetch('/__forms.html', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString(),
          });

          if (!response.ok) throw new Error('Signup failed');

          email.value = '';
          if (note) note.textContent = 'Welcome to the Feels Like Om community. We will be in touch soon.';
        } catch (error) {
          console.error(error);
          if (note) note.textContent = 'We could not save your email just now. Please try again.';
        } finally {
          if (button) {
            button.disabled = false;
            button.innerHTML = originalButton;
          }
        }
      });
    })();
  </script>`;

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('text/html')) return response;

  let html = await response.text();
  // Every page's JOURNEYS menu lists the journeys in src/data/journeys.js
  html = html.replace(/(JOURNEYS<\/summary>\s*<div class="submenu"[^>]*>)[\s\S]*?(<\/div>)/, `$1${journeyMenu}$2`);
  if (!html.includes('data-site-footer')) {
    html = html.replace(
      '</head>',
      '  <link rel="stylesheet" href="/site-footer.css" />\n</head>'
    );
    html = html.replace('</body>', `${footerMarkup}\n</body>`);
  }

  const headers = new Headers(response.headers);
  headers.delete('content-length');

  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
