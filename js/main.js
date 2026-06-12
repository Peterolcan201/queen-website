const testimonials = [
  {
    quote: "Queen Advance made securing funding incredibly simple and stress-free. The process was straightforward, and their team was incredibly supportive. Highly recommended!",
    author: "Sarah J., Small Business Owner"
  },
  {
    quote: "Queen Advance provided us with the financial support we needed without any hidden fees. Their transparent approach and excellent customer service made all the difference.",
    author: "David L., Restaurant Owner"
  },
  {
    quote: "Queen Advance offers the best experience I've had. Their team was professional, their terms were clear, and the entire process was seamless. I highly recommend them!",
    author: "Laura W., E-commerce Business Owner"
  },
  {
    quote: "Thanks to Queen Advance, we were able to expand our business and achieve our goals faster than we thought possible. Their competitive rates and flexible terms were a game changer.",
    author: "Michael T., Entrepreneur"
  },
  {
    quote: "I can't thank Queen Advance enough for their exceptional service. Their options were perfect for my needs, and their team guided me through every step with ease.",
    author: "Jessica P., Startup Founder"
  },
  {
    quote: "The support I received from Queen Advance was exceptional. They helped me secure funding quickly and efficiently, allowing me to focus on growing my business.",
    author: "James C., Tech Start-up Founder"
  },
  {
    quote: "I was impressed by the speed and efficiency of Queen Advance. The application process was quick, and the approval was even faster. A top-notch service!",
    author: "Emily R., Retail Manager"
  },
  {
    quote: "With Queen Advance, I finally got the funding I needed to grow my business. Their personalized approach and commitment to helping their clients stand out.",
    author: "Robert H., Freelance Consultant"
  },
  {
    quote: "Queen Advance provided a fantastic solution for my financing needs. Their expertise and customer care ensured I got the best terms possible. I'll definitely use them again!",
    author: "Amanda K., Fitness Studio Owner"
  }
];

const privacyHTML = `
  <p><strong>Effective Date:</strong> March 24, 2026</p>
  <p>Queen Advance ("Queen Advance," "we," "our," or "us") respects your privacy. This Privacy Policy explains what information we collect, how we use it, and your rights.</p>
  <h3>1. Information We Collect</h3>
  <p>We may collect information you voluntarily provide to us, including:</p>
  <ul>
    <li>Full name</li>
    <li>Email address</li>
    <li>Phone number</li>
    <li>Business name and business details</li>
    <li>Funding or application-related information</li>
    <li>Any other information submitted through our website, forms, email, phone, or text communications</li>
  </ul>
  <p>We may also collect:</p>
  <ul>
    <li>IP address</li>
    <li>Browser and device type</li>
    <li>Pages visited and usage data</li>
    <li>Cookies and similar technologies</li>
  </ul>
  <h3>2. How We Use Information</h3>
  <p>We may use your information to:</p>
  <ul>
    <li>Respond to inquiries and requests</li>
    <li>Evaluate funding eligibility</li>
    <li>Connect you with funding providers, partners, or service providers</li>
    <li>Communicate via phone, email, and SMS</li>
    <li>Provide customer support</li>
    <li>Improve our website, operations, and marketing</li>
    <li>Verify identity, prevent fraud, and comply with legal obligations</li>
  </ul>
  <h3>3. SMS Communications</h3>
  <p>By submitting your information, you consent to receive calls, emails, and SMS messages from Queen Advance, including marketing messages where permitted by law.</p>
  <ul>
    <li>Message frequency may vary</li>
    <li>Message and data rates may apply</li>
  </ul>
  <p><strong>Message Frequency and Fees</strong><br>You may receive up to 3 SMS messages per week. Standard message and data rates may apply as determined by your carrier.</p>
  <p><strong>Opt-Out and Support</strong><br>You may opt-out of SMS messages at any time by replying STOP. For assistance, reply HELP or contact us at <a href="mailto:deals@queenadvance.com">deals@queenadvance.com</a>.</p>
  <p><strong>Third-Party Sharing</strong><br>We do not sell, rent, or share your SMS opt-in information with third parties for their marketing purposes.</p>
  <h3>4. Sharing of Information</h3>
  <p>We do not sell your personal information.</p>
  <p>We may share your information with:</p>
  <ul>
    <li>Funding partners and lenders</li>
    <li>Service providers that help us operate our business</li>
    <li>Service providers (CRM, communications, analytics)</li>
    <li>Government agencies, regulators, or legal authorities when required by law</li>
    <li>Parties involved in a merger, acquisition, sale, or business transfer</li>
  </ul>
  <p>Text messaging opt-in information will not be sold, rented, or shared with third parties for their marketing purposes.</p>
  <h3>5. Cookies and Tracking</h3>
  <p>We use cookies and similar technologies to improve performance and user experience. You can adjust browser settings to limit cookies.</p>
  <h3>6. Data Security</h3>
  <p>We use commercially reasonable administrative, technical, and physical safeguards designed to protect your information. However, no system or transmission method is completely secure, and we cannot guarantee absolute security.</p>
  <h3>7. Data Retention</h3>
  <p>We retain information for as long as reasonably necessary to operate our business, provide services, comply with legal and regulatory obligations, resolve disputes, and enforce our agreements.</p>
  <h3>8. Your Choices</h3>
  <p>You may:</p>
  <ul>
    <li>Request access to your data</li>
    <li>Request correction of inaccurate information</li>
    <li>Request deletion (subject to legal limits)</li>
    <li>Opt out of marketing emails by using the unsubscribe link</li>
    <li>Opt out of SMS messages by replying STOP</li>
  </ul>
  <h3>9. Third-Party Links</h3>
  <p>We are not responsible for third-party websites linked from our site.</p>
  <h3>10. Children's Privacy</h3>
  <p>Our website and services are not directed to children under 13, and we do not knowingly collect personal information from children under 13.</p>
  <h3>11. Changes to This Policy</h3>
  <p>We may update this Privacy Policy from time to time. Any updates will be posted on this page with a revised effective date.</p>
  <h3>12. Contact Us</h3>
  <p>Queen Advance<br>Email: <a href="mailto:deals@queenadvance.com">deals@queenadvance.com</a></p>
`;

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initMobileNav();
  initScrollReveal();
  initTestimonials();
  initForm();
  initPrivacyModal();
});


function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => observer.observe(el));
}

function getInitials(name) {
  return name
    .split(/[\s,]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const starSVG = `<svg viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;

function initHeader() {
  const header = document.getElementById("header");
  const hero = document.getElementById("home");
  const heroHeight = hero ? hero.offsetHeight * 0.6 : 400;

  const onScroll = () => {
    const scrolled = window.scrollY > 20;
    header.classList.toggle("header--scrolled", scrolled);
    header.classList.toggle("header--hero", window.scrollY < heroHeight && !scrolled);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });

  nav.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    });
  });
}

function initTestimonials() {
  const track = document.getElementById("testimonialTrack");
  const dotsContainer = document.getElementById("testimonialDots");
  let current = 0;
  let autoplayTimer;

  testimonials.forEach((t, i) => {
    const block = document.createElement("blockquote");
    block.className = "testimonial" + (i === 0 ? " active" : "");
    const [name, role] = t.author.split(", ");
    const initials = getInitials(name);
    const stars = starSVG.repeat(5);
    block.innerHTML = `
      <div class="testimonial__stars">${stars}</div>
      <p>${t.quote}</p>
      <div class="testimonial__author">
        <div class="testimonial__avatar">${initials}</div>
        <footer>${name}<span>${role || ""}</span></footer>
      </div>`;
    track.appendChild(block);

    const dot = document.createElement("button");
    dot.className = "testimonial-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const blocks = track.querySelectorAll(".testimonial");
  const dots = dotsContainer.querySelectorAll(".testimonial-dot");

  function goTo(index) {
    blocks[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (index + testimonials.length) % testimonials.length;
    blocks[current].classList.add("active");
    dots[current].classList.add("active");
    resetAutoplay();
  }

  document.getElementById("prevTestimonial").addEventListener("click", () => goTo(current - 1));
  document.getElementById("nextTestimonial").addEventListener("click", () => goTo(current + 1));

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => goTo(current + 1), 6000);
  }

  resetAutoplay();
}

function initForm() {
  const form = document.getElementById("leadForm");
  const success = document.getElementById("formSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const consent = document.getElementById("smsConsent");
    if (!consent.checked) {
      consent.focus();
      return;
    }

    form.querySelector('button[type="submit"]').disabled = true;
    success.hidden = false;
    form.reset();

    setTimeout(() => {
      form.querySelector('button[type="submit"]').disabled = false;
    }, 3000);
  });
}

function initPrivacyModal() {
  const modal = document.getElementById("privacyModal");
  const body = document.getElementById("privacyBody");
  body.innerHTML = privacyHTML;

  const open = () => modal.showModal();
  const close = () => modal.close();

  document.querySelectorAll("[data-open-privacy]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      open();
    });
  });

  document.getElementById("closePrivacy").addEventListener("click", close);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
}
