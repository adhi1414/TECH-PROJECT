const page = window.location.pathname.split('/').pop() || 'index.html';
const publicPages = ['login.html', 'signup.html'];

function initAOS() {
  if (window.AOS) {
    AOS.init();
  }
}

function initParticles() {
  const particleElement = document.getElementById('particles-js');
  if (particleElement && window.particlesJS) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: '#00F5FF' },
        shape: { type: 'circle' },
        opacity: { value: 0.5, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: true, distance: 150, color: '#00F5FF', opacity: 0.4, width: 1 },
        move: { enable: true, speed: 6, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
      },
      interactivity: {
        detect_on: 'canvas',
        events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' } },
        modes: { repulse: { distance: 200, duration: 0.4 }, push: { particles_nb: 4 } }
      },
      retina_detect: true
    });
  }
}

function animateHero() {
  const heroHeading = document.querySelector('.hero h1');
  const heroText = document.querySelector('.hero p');
  const cta = document.querySelector('.cta-buttons');

  if (window.gsap && heroHeading) {
    gsap.from(heroHeading, { duration: 1, y: 50, opacity: 0 });
  }

  if (window.gsap && heroText) {
    gsap.from(heroText, { duration: 1, y: 50, opacity: 0, delay: 0.5 });
  }

  if (window.gsap && cta) {
    gsap.from(cta, { duration: 1, y: 50, opacity: 0, delay: 1 });
  }
}

function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem('techNovaUsers') || '[]');
  } catch (error) {
    return [];
  }
}

function saveAccounts(accounts) {
  localStorage.setItem('techNovaUsers', JSON.stringify(accounts));
}

function getLoggedInUser() {
  return localStorage.getItem('techNovaLoggedIn');
}

function setLoggedInUser(email) {
  localStorage.setItem('techNovaLoggedIn', email);
}

function clearLoggedInUser() {
  localStorage.removeItem('techNovaLoggedIn');
}

function findAccount(loginValue) {
  const accounts = getAccounts();
  return accounts.find(account => account.username.toLowerCase() === loginValue.toLowerCase() || account.email.toLowerCase() === loginValue.toLowerCase());
}

function getLoggedInAccount() {
  const email = getLoggedInUser();
  if (!email) return null;
  return getAccounts().find(account => account.email === email) || null;
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem('techNovaBookings') || '[]');
  } catch (error) {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem('techNovaBookings', JSON.stringify(bookings));
}

function addBooking(booking) {
  const bookings = getBookings();
  bookings.push(booking);
  saveBookings(bookings);
}

function getPayments() {
  try {
    return JSON.parse(localStorage.getItem('techNovaPayments') || '[]');
  } catch (error) {
    return [];
  }
}

function savePayments(payments) {
  localStorage.setItem('techNovaPayments', JSON.stringify(payments));
}

function recordPayment(payment) {
  const payments = getPayments();
  payments.push(payment);
  savePayments(payments);
}

function logoutUser() {
  clearLoggedInUser();
  window.location.href = 'index.html';
}

function requireAuth() {
  const loggedIn = !!getLoggedInUser();
  if (page === 'dashboard.html' && !loggedIn) {
    window.location.href = 'login.html';
    return;
  }
  if ((page === 'login.html' || page === 'signup.html') && loggedIn) {
    window.location.href = 'dashboard.html';
  }
}

function renderAuthAction() {
  const authAction = document.getElementById('auth-action');
  if (!authAction) return;

  const loggedIn = !!getLoggedInUser();
  if (loggedIn) {
    authAction.innerHTML = `
      <a class="btn nav-btn secondary" href="dashboard.html">TechNova Academy</a>
      <div class="profile-menu">
        <button id="profile-btn" class="icon-btn" aria-label="Open profile menu">👤</button>
        <div class="profile-dropdown" id="profile-dropdown">
          <a href="dashboard.html#profile-section">Profile</a>
          <a href="dashboard.html#booking-section">Bookings</a>
          <a href="dashboard.html#faq-section">FAQ</a>
          <button id="logout-btn" type="button">Logout</button>
        </div>
      </div>
    `;

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', logoutUser);
    }

    const profileBtn = document.getElementById('profile-btn');
    const profileMenu = document.querySelector('.profile-menu');
    if (profileBtn && profileMenu) {
      profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        profileMenu.classList.toggle('open');
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.profile-menu')) {
          profileMenu.classList.remove('open');
        }
      });
    }
  } else {
    authAction.innerHTML = `
      <a class="btn nav-btn secondary" href="login.html">Login</a>
      <a class="btn nav-btn primary" href="signup.html">Sign Up</a>
    `;
  }
}

const themeKey = 'techNovaTheme';

function applyTheme(theme) {
  const body = document.body;
  body.classList.toggle('light-mode', theme === 'light');
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.textContent = theme === 'light' ? '☀️' : '🌙';
  }
}

function getSavedTheme() {
  return localStorage.getItem(themeKey) || 'dark';
}

function setSavedTheme(theme) {
  localStorage.setItem(themeKey, theme);
  applyTheme(theme);
}

function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) {
    applyTheme(getSavedTheme());
    return;
  }

  const currentTheme = getSavedTheme();
  applyTheme(currentTheme);

  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
    setSavedTheme(nextTheme);
  });
}

function initSearchBar() {
  const searchInput = document.getElementById('site-search');
  const searchBtn = document.getElementById('search-btn');
  if (!searchInput || !searchBtn) return;

  const performSearch = () => {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const cards = Array.from(document.querySelectorAll('.learning-card, .tech-card, .package-card, .dashboard-card, .booking-item, .faq-item'));
    if (!searchTerm) {
      cards.forEach(card => card.style.display = 'block');
      return;
    }

    const matches = cards.filter(card => card.textContent.toLowerCase().includes(searchTerm));
    cards.forEach(card => card.style.display = matches.includes(card) ? 'block' : 'none');

    if (!matches.length) {
      alert('No results found for "' + searchInput.value + '". Try another term.');
    }
  };

  searchBtn.addEventListener('click', performSearch);
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      performSearch();
    }
  });
}

function initNotifications() {
  const notificationBtn = document.getElementById('notification-btn');
  if (!notificationBtn) return;

  const panel = document.createElement('div');
  panel.className = 'notification-panel';
  panel.innerHTML = `
    <div class="notification-panel-header">Notifications</div>
    <div class="notification-item">New learning module added: TechNova Skills Platform Essentials.</div>
    <div class="notification-item">Reminder: Book your live class for this week.</div>
    <div class="notification-item">New FAQ entry available in TechNova EdTech support.</div>
  `;
  document.body.appendChild(panel);

  notificationBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('visible');
  });

  document.addEventListener('click', () => {
    panel.classList.remove('visible');
  });
  panel.addEventListener('click', (e) => {
    e.stopPropagation();
  });
}

function initNavbarToggle() {
  const hamburger = document.querySelector('.hamburger');
  const navUl = document.querySelector('nav ul');
  if (hamburger && navUl) {
    hamburger.addEventListener('click', () => {
      navUl.classList.toggle('active');
    });
  }
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function animateCounters() {
  const counterElements = document.querySelectorAll('.stat h3');
  if (!counterElements.length) return;

  function animateCounter(element, target) {
    let current = 0;
    const increment = Math.max(1, target / 100);
    const timer = setInterval(() => {
      current += increment;
      element.textContent = Math.floor(current);
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      }
    }, 20);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const target = parseInt(element.getAttribute('data-target'), 10);
        if (!Number.isNaN(target)) {
          animateCounter(element, target);
        }
        observer.unobserve(element);
      }
    });
  });

  counterElements.forEach(stat => {
    stat.setAttribute('data-target', stat.textContent);
    stat.textContent = '0';
    observer.observe(stat);
  });
}

function initTiltCards() {
  document.querySelectorAll('.tech-card, .learning-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  });
}

function initContactForm() {
  const contactForm = document.querySelector('.contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const requestType = document.getElementById('request-type').value;
    const requestCourse = document.getElementById('request-course').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !requestType || !requestCourse || !message) {
      alert('Please fill in all fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      alert('Please enter a valid email.');
      return;
    }

    let responseMessage = 'Your request has been received. We will contact you soon.';
    if (requestType === 'book-class') {
      responseMessage = 'Your live class request has been received. We will follow up soon with schedules and pricing.';
    } else if (requestType === 'ask-doubt') {
      responseMessage = 'Your doubt has been submitted. We will respond with a clear explanation soon.';
    } else if (requestType === 'course-info') {
      responseMessage = 'Thank you for requesting course information. We will share the study plan shortly.';
    }

    alert(responseMessage);
    contactForm.reset();
  });
}

function initCodingEditor() {
  const htmlEditor = document.getElementById('html-editor');
  const cssEditor = document.getElementById('css-editor');
  const jsEditor = document.getElementById('js-editor');
  const codeEditor = document.getElementById('code-editor');
  const codeLabel = document.getElementById('code-language-label');
  const modeTitle = document.getElementById('coding-mode-title');
  const modeSubtitle = document.getElementById('coding-mode-subtitle');
  const preview = document.getElementById('preview');
  const terminal = document.getElementById('terminal-output');
  const courseDescription = document.getElementById('course-description');
  const uiEditor = document.querySelector('.editor.ui-mode');
  const codeEditorPanel = document.querySelector('.editor.code-mode');
  const runBtn = document.getElementById('run-btn');
  const resetBtn = document.getElementById('reset-btn');

  if (!terminal || !runBtn || !resetBtn || !courseDescription) return;

  const samples = {
    ui: {
      html: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n  <p>This is a sample HTML page.</p>\n</body>\n</html>',
      css: 'body {\n  font-family: Arial, sans-serif;\n  background-color: #f0f0f0;\n  text-align: center;\n}\n\nh1 {\n  color: #333;\n}',
      js: "console.log('Hello, World!');"
    },
    python: "print('Hello, World!')\nfor i in range(3):\n  print('Line', i + 1)",
    java: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, World!\");\n  }\n}\n",
    c: "#include <stdio.h>\n\nint main() {\n  printf(\"Hello, World!\\n\");\n  return 0;\n}"
  };

  const descriptions = {
    java: {
      title: 'Java Course Overview',
      text: 'Java is a powerful, object-oriented language used for application development. This course covers variables, classes, methods, and object-oriented design principles.',
      note: 'This mode is a course overview only; live Java compilation is not supported in this browser version.'
    },
    c: {
      title: 'C Programming Overview',
      text: 'C is a core systems programming language used in operating systems and embedded software. The course explains variables, pointers, functions, and memory handling.',
      note: 'This mode is a course overview only; live C compilation is not supported in this browser version.'
    },
    ai: {
      title: 'AI Course Overview',
      text: 'AI is about making computers smart like humans. Learn simple examples like voice assistants and games that learn from you.',
      note: 'This mode is a course overview only. Basic AI concepts are explained here instead of a code editor.'
    },
    cybersecurity: {
      title: 'Cybersecurity Course Overview',
      text: 'Cybersecurity is about keeping computers and information safe from bad people on the internet.',
      note: 'This mode is a course overview only. Basic security tips are shared here instead of coding exercises.'
    }
  };

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function getMode() {
    const raw = getQueryParam('mode') ? getQueryParam('mode').toLowerCase() : '';
    const allModes = ['html', 'css', 'javascript', 'python', 'java', 'c', 'ai', 'cybersecurity'];
    return allModes.includes(raw) ? raw : null;
  }

  function setMode(mode) {
    const isUI = ['html', 'css', 'javascript'].includes(mode);
    const isPython = mode === 'python';
    const isUnsupported = ['java', 'c', 'ai', 'cybersecurity'].includes(mode);
    const noMode = !mode;

    if (uiEditor) uiEditor.style.display = isUI ? 'block' : 'none';
    if (codeEditorPanel) codeEditorPanel.style.display = isPython ? 'block' : 'none';
    if (preview) preview.style.display = isUI ? 'block' : 'none';
    if (courseDescription) courseDescription.style.display = (isUnsupported || noMode) ? 'block' : 'none';
    if (terminal) terminal.style.display = isUI || isPython ? 'block' : 'none';
    if (runBtn) runBtn.style.display = isUI || isPython ? 'inline-block' : 'none';
    if (resetBtn) resetBtn.style.display = isUI || isPython ? 'inline-block' : 'none';

    if (modeTitle) {
      modeTitle.textContent = isUI ? 'HTML/CSS/JS Practice' : isPython ? 'Python Practice' : isUnsupported ? descriptions[mode].title : 'Coding Space';
    }

    if (modeSubtitle) {
      if (isUI) {
        if (mode === 'html') {
          modeSubtitle.textContent = 'Practice HTML structure with the full browser editor.';
        } else if (mode === 'css') {
          modeSubtitle.textContent = 'Practice CSS styling for responsive layouts.';
        } else {
          modeSubtitle.textContent = 'Practice JavaScript logic inside the browser preview.';
        }
      } else if (isPython) {
        modeSubtitle.textContent = 'Practice Python code execution in the terminal output.';
      } else if (isUnsupported) {
        modeSubtitle.textContent = descriptions[mode].text;
      } else {
        modeSubtitle.textContent = 'Open a Learning topic and click Practice in Coding Space to begin.';
      }
    }

    if (isUI && htmlEditor && cssEditor && jsEditor) {
      htmlEditor.value = samples.ui.html;
      cssEditor.value = samples.ui.css;
      jsEditor.value = samples.ui.js;
      if (terminal) terminal.textContent = 'Ready to run UI preview. Click Run to see the page.';
    }

    if (isPython && codeEditor) {
      if (codeLabel) codeLabel.textContent = 'Python Code';
      codeEditor.value = samples.python;
      if (terminal) terminal.textContent = 'Ready to run Python code. Click Run to execute the sample.';
    }

    if (isUnsupported && courseDescription) {
      const entry = descriptions[mode];
      courseDescription.innerHTML = `<h3>${entry.title}</h3><p>${entry.text}</p><p><strong>Note:</strong> ${entry.note}</p>`;
      if (terminal) terminal.textContent = '';
    }

    if (noMode && courseDescription) {
      courseDescription.innerHTML = `<h3>Open from Learning</h3><p>Please open a topic from the Learning page and click Practice in Coding Space. The page will then show the right editor or course overview for your selection.</p>`;
      if (terminal) terminal.textContent = '';
    }

    if (isUI || isPython) {
      runCode();
    }
  }

  function runCode() {
    const mode = getMode();
    if (mode === 'html' || mode === 'css' || mode === 'javascript') {
      if (htmlEditor && cssEditor && jsEditor && preview) {
        const html = htmlEditor.value;
        const css = cssEditor.value;
        const js = jsEditor.value;
        preview.srcdoc = `
          <html>
            <head>
              <style>${css}</style>
            </head>
            <body>
              ${html}
              <script>${js} <\/script>
            </body>
          </html>
        `;
        if (terminal) terminal.textContent = 'UI preview updated. Check the frame above.';
      }
    } else if (mode === 'python') {
      const code = codeEditor ? codeEditor.value : '';
      const matches = code.match(/print\((['"])(.*?)\1\)/g) || [];
      const output = matches.length ? matches.map(line => line.replace(/print\((['"])(.*?)\1\)/, '$2')).join('\n') : 'Python interpreted successfully. No output captured.';
      if (terminal) terminal.textContent = output;
    }
  }

  function resetEditor() {
    const mode = getMode();
    if (mode === 'html' || mode === 'css' || mode === 'javascript') {
      if (htmlEditor && cssEditor && jsEditor) {
        htmlEditor.value = samples.ui.html;
        cssEditor.value = samples.ui.css;
        jsEditor.value = samples.ui.js;
        runCode();
      }
    } else if (mode === 'python' && codeEditor) {
      codeEditor.value = samples.python;
      runCode();
    }
  }

  if (htmlEditor) htmlEditor.addEventListener('input', runCode);
  if (cssEditor) cssEditor.addEventListener('input', runCode);
  if (jsEditor) jsEditor.addEventListener('input', runCode);
  if (codeEditor) codeEditor.addEventListener('input', runCode);

  runBtn.addEventListener('click', runCode);
  resetBtn.addEventListener('click', resetEditor);

  setMode(getMode());
}

function initAuthForms() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const loginValue = document.getElementById('login-user').value.trim();
      const password = document.getElementById('login-password').value;

      const account = findAccount(loginValue);
      if (!account || account.password !== password) {
        alert('Invalid username/email or password.');
        return;
      }

      setLoggedInUser(account.email);
      alert('Welcome back, ' + account.username + '!');
      window.location.href = 'dashboard.html';
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim();
      const password = document.getElementById('signup-password').value;
      const confirmPassword = document.getElementById('signup-confirm').value;

      if (!username || !email || !password || !confirmPassword) {
        alert('Please fill in every field.');
        return;
      }

      if (password !== confirmPassword) {
        alert('Passwords do not match. Please check both fields.');
        return;
      }

      if (!/\S+@\S+\.\S+/.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      const accounts = getAccounts();
      if (accounts.some(account => account.username.toLowerCase() === username.toLowerCase())) {
        alert('Username already exists. Please choose another.');
        return;
      }

      if (accounts.some(account => account.email.toLowerCase() === email.toLowerCase())) {
        alert('An account with this email already exists.');
        return;
      }

      accounts.push({ username, email, password });
      saveAccounts(accounts);
      setLoggedInUser(email);
      alert('Account created successfully! Welcome to TechNova.');
      window.location.href = 'dashboard.html';
    });
  }
}

function initDashboardPage() {
  if (page !== 'dashboard.html') return;

  const user = getLoggedInAccount();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  const title = document.getElementById('dashboard-title');
  const subtitle = document.getElementById('dashboard-subtitle');
  const bookingCount = document.getElementById('booking-count');
  const paymentCount = document.getElementById('payment-count');
  const bookingList = document.getElementById('booking-list');
  const bookingForm = document.getElementById('booking-form');
  const profileName = document.getElementById('profile-name');
  const profileEmail = document.getElementById('profile-email');
  const emailUpdatesCheckbox = document.getElementById('email-updates');
  const defaultDarkModeCheckbox = document.getElementById('dark-mode-toggle');
  const faqItems = document.querySelectorAll('.faq-item');

  const settingsKey = `techNovaSettings_${user.email}`;
  const storedSettings = JSON.parse(localStorage.getItem(settingsKey) || '{}');

  if (title) title.textContent = `Welcome, ${user.username}`;
  if (subtitle) subtitle.textContent = `You are signed in as ${user.email}. Manage your bookings, practice sessions, and class requests here.`;
  if (profileName) profileName.textContent = user.username;
  if (profileEmail) profileEmail.textContent = user.email;
  if (emailUpdatesCheckbox) emailUpdatesCheckbox.checked = storedSettings.emailUpdates ?? true;
  if (defaultDarkModeCheckbox) {
    defaultDarkModeCheckbox.checked = storedSettings.darkMode ?? false;
    defaultDarkModeCheckbox.addEventListener('change', () => {
      const nextTheme = defaultDarkModeCheckbox.checked ? 'dark' : 'light';
      setSavedTheme(nextTheme);
      localStorage.setItem(settingsKey, JSON.stringify({
        ...storedSettings,
        emailUpdates: emailUpdatesCheckbox ? emailUpdatesCheckbox.checked : storedSettings.emailUpdates,
        darkMode: defaultDarkModeCheckbox.checked
      }));
    });
  }
  if (emailUpdatesCheckbox) {
    emailUpdatesCheckbox.addEventListener('change', () => {
      localStorage.setItem(settingsKey, JSON.stringify({
        ...storedSettings,
        emailUpdates: emailUpdatesCheckbox.checked,
        darkMode: defaultDarkModeCheckbox ? defaultDarkModeCheckbox.checked : storedSettings.darkMode ?? false
      }));
    });
  }

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        item.classList.toggle('open');
      });
    }
  });

  function renderBookings() {
    const bookings = getBookings().filter(entry => entry.email === user.email);
    if (bookingCount) bookingCount.textContent = bookings.length;
    if (bookingList) {
      if (!bookings.length) {
        bookingList.innerHTML = '<p>No bookings yet. Book your first class to get started.</p>';
        return;
      }
      bookingList.innerHTML = bookings.map(entry => `
        <div class="booking-item">
          <h4>${entry.package}</h4>
          <p><strong>Date:</strong> ${entry.date}</p>
          <p><strong>Time:</strong> ${entry.time}</p>
          <p><strong>Topic:</strong> ${entry.topic}</p>
          <p>${entry.notes}</p>
        </div>
      `).join('');
    }
  }

  function renderPayments() {
    const payments = getPayments().filter(entry => entry.email === user.email);
    if (paymentCount) paymentCount.textContent = payments.length;
  }

  renderBookings();
  renderPayments();

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const classPackage = document.getElementById('class-package').value;
      const classDate = document.getElementById('class-date').value.trim();
      const classTime = document.getElementById('class-time').value.trim();
      const classTopic = document.getElementById('class-topic').value.trim();
      const bookingNotes = document.getElementById('booking-notes').value.trim();

      if (!classPackage || !classDate || !classTime || !classTopic || !bookingNotes) {
        alert('Please complete every booking field.');
        return;
      }

      const amountMatch = classPackage.match(/\d+/);
      const amount = amountMatch ? parseInt(amountMatch[0], 10) : 0;
      const booking = {
        email: user.email,
        package: classPackage,
        date: classDate,
        time: classTime,
        topic: classTopic,
        notes: bookingNotes,
        submitted: new Date().toLocaleDateString()
      };

      addBooking(booking);
      recordPayment({ email: user.email, package: classPackage, amount, date: new Date().toLocaleDateString() });
      alert('Booking confirmed. Your payment is recorded and we will contact you with the schedule.');
      bookingForm.reset();
      renderBookings();
      renderPayments();
    });
  }
}

function initLearningDetailPage() {
  if (page !== 'learning-detail.html') return;

  const title = document.querySelector('.detail-title');
  const description = document.querySelector('.detail-description');
  const topic = new URLSearchParams(window.location.search).get('topic') || 'html';
  const topicDescSection = document.getElementById('topic-description');
  const standardContent = document.getElementById('standard-content');
  const descTitle = document.getElementById('desc-title');
  const descText = document.getElementById('desc-text');
  const descDetails = document.getElementById('desc-details');

  const details = {
    html: {
      title: 'HTML Basics - Start Here!',
      description: 'HTML is the foundation of every website. It\'s the markup language that structures content on web pages using tags and elements.',
      extended: {
        overview: 'HTML is your first step into web development. It defines the structure and meaning of web content using semantic elements.',
        keyTopics: [
          'Basic Tags: Headings, paragraphs, and simple text formatting',
          'Adding Images: Putting pictures on your web page',
          'Creating Links: Making clickable links to other pages',
          'Lists and Tables: Organizing information neatly',
          'Simple Forms: Basic input boxes and buttons'
        ],
        applications: 'HTML is the skeleton of every website. You need HTML to create any web page.'
      }
    },
    css: {
      title: 'CSS - Make It Beautiful',
      description: 'CSS brings design to life. Style your web pages with colors, layouts, fonts, and animations to create visually stunning interfaces.',
      extended: {
        overview: 'CSS (Cascading Style Sheets) controls the visual presentation of your HTML pages. Learn how to make your websites look professional.',
        keyTopics: [
          'Basic Styling: Changing colors, fonts, and sizes',
          'Page Layout: Arranging elements on your web page',
          'Making it Responsive: Making your site work on phones and computers',
          'Colors and Backgrounds: Choosing beautiful colors for your site',
          'Simple Animations: Adding small movements and effects'
        ],
        applications: 'CSS makes your web pages look beautiful and professional. Every good website needs CSS.'
      }
    },
    javascript: {
      title: 'JavaScript - Make It Interactive',
      description: 'JavaScript adds interactivity and logic to web pages. Create dynamic websites that respond to user actions and update in real-time.',
      extended: {
        overview: 'JavaScript is the programming language of the web. It lets you create interactive features like buttons, forms, animations, and much more.',
        keyTopics: [
          'Basic Commands: Simple instructions like showing messages and getting user input',
          'Making Choices: If-then statements for decision making',
          'Repeating Actions: Loops to do things multiple times',
          'Working with Web Pages: Changing text and colors on your site',
          'Simple Games: Making buttons work and creating basic interactions'
        ],
        applications: 'JavaScript makes web pages fun and interactive. You can create games, forms, and responsive websites.'
      }
    },
    python: {
      title: 'Python - The Beginner\'s Language',
      description: 'Python is easy to learn and incredibly powerful. It\'s the go-to language for beginners and is used in data science, AI, and automation.',
      extended: {
        overview: 'Python is perfect for learning programming fundamentals. Its clean syntax makes it easy to understand and write code quickly.',
        keyTopics: [
          'Getting Started: Setting up Python and writing your first program',
          'Variables & Types: Understanding data types and how to store information',
          'Control Flow: If-statements, loops, and decision-making in code',
          'Functions: Breaking problems into reusable pieces of code',
          'Lists & Dictionaries: Working with collections of data',
          'File I/O: Reading and writing data to files',
          'Libraries: Using pre-built libraries for common tasks'
        ],
        applications: 'Python is used for simple programs, games, websites, and automating boring tasks. It\'s perfect for beginners.'
      }
    },
    ai: {
      title: 'AI & Machine Learning Basics',
      description: 'Artificial Intelligence is transforming the world. Learn the fundamentals of AI and machine learning, including algorithms and real-world applications.',
      extended: {
        overview: 'AI is when computers can do smart things like recognizing pictures or helping with homework. It\'s like teaching a computer to learn!',
        keyTopics: [
          'What is AI?: Computers that can think and learn like humans',
          'Simple Examples: Voice assistants, games that get better, photo recognition',
          'How it Works: Computers learn from lots of examples and practice',
          'Everyday Uses: Recommending movies, helping with homework, smart phones'
        ],
        applications: 'AI helps with fun things like games, music recommendations, and making phones smarter. You\'ll learn the basics in your engineering course.',
        future: 'AI is becoming more common every day. Learning the basics now will help you understand future technology.'
      }
    },
    cybersecurity: {
      title: 'Cybersecurity Essentials',
      description: 'Learn how to protect systems and data from cyber attacks. Understand security principles, safe coding practices, and network defense.',
      extended: {
        overview: 'Cybersecurity is about keeping computers and information safe from bad people on the internet.',
        keyTopics: [
          'Password Safety: Making strong passwords and keeping them secret',
          'Safe Internet Use: Recognizing dangerous websites and emails',
          'Basic Protection: Using antivirus software and keeping software updated',
          'Personal Security: Protecting your own information and devices',
          'Simple Rules: Don\'t click suspicious links, don\'t share passwords'
        ],
        applications: 'Cybersecurity helps protect your personal information, school work, and keeps your devices safe from viruses.',
        future: 'Everyone needs to know basic cybersecurity. It\'s important for protecting your future job and personal information.'
      }
    }
  };

  const selected = details[topic] || details.html;
  if (title) title.textContent = selected.title;
  if (description) description.textContent = selected.description;

  // Show expanded descriptions for AI and Cybersecurity
  const isExtended = selected.extended;
  if (topicDescSection && standardContent) {
    if (isExtended) {
      topicDescSection.style.display = 'block';
      standardContent.style.display = 'none';
      if (descTitle) descTitle.textContent = selected.title + ' - Comprehensive Overview';
      if (descText) descText.textContent = selected.extended.overview;
      
      descDetails.innerHTML = `
        <div>
          <h3>Key Topics</h3>
          <ul>${selected.extended.keyTopics.map(item => `<li>${item}</li>`).join('')}</ul>
        </div>
        ${selected.extended.applications ? `
        <div>
          <h3>Real-World Applications</h3>
          <p>${selected.extended.applications}</p>
        </div>
        ` : ''}
        ${selected.extended.threats ? `
        <div>
          <h3>Common Threats & Challenges</h3>
          <p>${selected.extended.threats}</p>
        </div>
        ` : ''}
        ${selected.extended.future || selected.extended.careers ? `
        <div>
          <h3>${selected.extended.future ? 'Future Outlook' : 'Career Opportunities'}</h3>
          <p>${selected.extended.future || selected.extended.careers}</p>
        </div>
        ` : ''}
      `;
    } else {
      topicDescSection.style.display = 'none';
      standardContent.style.display = 'block';
    }
  }

  const practiceButton = document.getElementById('practice-button');
  if (practiceButton) {
    practiceButton.href = `codingspace.html?mode=${encodeURIComponent(topic)}`;
  }
}

function highlightActiveNav() {
  const links = document.querySelectorAll('nav ul li a');
  links.forEach(link => {
    if (link.getAttribute('href') === page) {
      link.classList.add('active');
    }
  });
}

function initPage() {
  requireAuth();
  initAOS();
  initParticles();
  animateHero();
  initNavbarToggle();
  initSmoothScroll();
  animateCounters();
  initTiltCards();
  initContactForm();
  initCodingEditor();
  initAuthForms();
  initDashboardPage();
  initLearningDetailPage();
  renderAuthAction();
  initThemeToggle();
  initSearchBar();
  initNotifications();
  highlightActiveNav();
}

initPage();