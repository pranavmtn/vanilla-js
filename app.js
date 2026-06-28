/* ============================================
   VANILLA JS LEARNING PLAYGROUND
   All JavaScript — zero dependencies!
   ============================================ */

// ─── Wait for DOM to be ready ───────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // ================================================
  // NAVBAR: scroll effect + active section tracking
  // ================================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  // Shrink navbar on scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Highlight active section in nav
  const observerOptions = { root: null, rootMargin: '-40% 0px -60% 0px', threshold: 0 };
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // Mobile nav toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close mobile nav when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });


  // ================================================
  // THEME TOGGLE (dark / light)
  // ================================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('.theme-icon');

  // Load saved theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeIcon.textContent = savedTheme === 'dark' ? '🌙' : '☀️';

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeIcon.textContent = next === 'dark' ? '🌙' : '☀️';
  });


  // ================================================
  // HERO: Animated counter stats
  // ================================================
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounters() {
    statNumbers.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 1500;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
    });
  }

  // Animate when hero comes into view
  const heroObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
      heroObserver.disconnect();
    }
  }, { threshold: 0.5 });
  heroObserver.observe(document.getElementById('hero-stats'));


  // ================================================
  // SCROLL REVEAL: Animate cards on scroll
  // ================================================
  document.querySelectorAll('.lesson-card, .section-header').forEach(el => {
    el.classList.add('reveal');
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  // ================================================
  // SECTION 1: DOM MANIPULATION
  // ================================================

  // --- Change Text ---
  const domTextTarget = document.getElementById('dom-text-target');
  const domChangeBtn = document.getElementById('dom-change-text');
  const textOptions = [
    '🎉 Text changed via textContent!',
    '🚀 JavaScript is powerful!',
    '💡 DOM manipulation is easy!',
    '✨ Vanilla JS, no frameworks!',
    '🔥 You\'re learning fast!',
  ];
  let textIndex = 0;

  domChangeBtn.addEventListener('click', () => {
    domTextTarget.textContent = textOptions[textIndex];
    domTextTarget.style.transform = 'scale(1.1)';
    setTimeout(() => { domTextTarget.style.transform = 'scale(1)'; }, 200);
    textIndex = (textIndex + 1) % textOptions.length;
  });

  // --- Change Styles ---
  const styleBox = document.getElementById('dom-style-box');
  const colorBtn = document.getElementById('dom-color-btn');
  const roundBtn = document.getElementById('dom-round-btn');
  let isRound = false;

  function randomHSL() {
    return `hsl(${Math.random() * 360}, 70%, 55%)`;
  }

  colorBtn.addEventListener('click', () => {
    styleBox.style.backgroundColor = randomHSL();
    styleBox.style.transform = 'rotate(' + (Math.random() * 20 - 10) + 'deg)';
    setTimeout(() => { styleBox.style.transform = 'rotate(0)'; }, 300);
  });

  roundBtn.addEventListener('click', () => {
    isRound = !isRound;
    styleBox.style.borderRadius = isRound ? '50%' : 'var(--radius-sm)';
  });

  // --- Create & Remove Elements ---
  const domList = document.getElementById('dom-list');
  const addItemBtn = document.getElementById('dom-add-item');
  const clearAllBtn = document.getElementById('dom-clear-all');
  let itemCount = 1;

  function createListItem(text) {
    const li = document.createElement('li');
    li.textContent = text + ' ';
    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.setAttribute('aria-label', 'Remove');
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', () => {
      li.style.opacity = '0';
      li.style.transform = 'translateX(20px)';
      setTimeout(() => li.remove(), 200);
    });
    li.appendChild(removeBtn);
    return li;
  }

  // Attach remove handler to initial item
  domList.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const li = btn.parentElement;
      li.style.opacity = '0';
      li.style.transform = 'translateX(20px)';
      setTimeout(() => li.remove(), 200);
    });
  });

  addItemBtn.addEventListener('click', () => {
    itemCount++;
    domList.appendChild(createListItem('Item ' + itemCount));
  });

  clearAllBtn.addEventListener('click', () => {
    domList.innerHTML = '';
    itemCount = 0;
  });


  // ================================================
  // SECTION 2: EVENT HANDLING
  // ================================================

  // --- Click Counter ---
  const clickCount = document.getElementById('click-count');
  const clickBtn = document.getElementById('click-btn');
  const clickReset = document.getElementById('click-reset');
  let count = 0;

  clickBtn.addEventListener('click', () => {
    count++;
    clickCount.textContent = count;
    clickCount.classList.add('bump');
    setTimeout(() => clickCount.classList.remove('bump'), 200);
  });

  clickReset.addEventListener('click', () => {
    count = 0;
    clickCount.textContent = '0';
  });

  // --- Keyboard Events ---
  const keyDisplay = document.getElementById('key-display');
  const keyName = document.getElementById('key-name');
  const keyCode = document.getElementById('key-code');

  document.addEventListener('keydown', (e) => {
    keyDisplay.textContent = e.key === ' ' ? 'Space' : e.key;
    keyDisplay.classList.add('active');
    keyName.textContent = e.key;
    keyCode.textContent = e.code;
  });

  document.addEventListener('keyup', () => {
    keyDisplay.classList.remove('active');
  });

  // --- Mouse Tracker ---
  const mouseArea = document.getElementById('mouse-area');
  const mouseDot = document.getElementById('mouse-dot');
  const mouseCoords = document.getElementById('mouse-coords');

  mouseArea.addEventListener('mousemove', (e) => {
    const x = e.offsetX;
    const y = e.offsetY;
    mouseDot.style.left = x + 'px';
    mouseDot.style.top = y + 'px';
    mouseCoords.textContent = `x: ${x}, y: ${y}`;
  });


  // ================================================
  // SECTION 3: LOCAL STORAGE
  // ================================================

  // --- Persistent Notes ---
  const storageNote = document.getElementById('storage-note');
  const storageStatus = document.getElementById('storage-status');
  const storageClear = document.getElementById('storage-clear');

  // Load saved note
  const savedNote = localStorage.getItem('vanillajs_note');
  if (savedNote) storageNote.value = savedNote;

  let saveTimeout;
  storageNote.addEventListener('input', () => {
    storageStatus.textContent = '⏳ Saving...';
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      localStorage.setItem('vanillajs_note', storageNote.value);
      storageStatus.textContent = '💾 Auto-saved!';
    }, 500);
  });

  storageClear.addEventListener('click', () => {
    storageNote.value = '';
    localStorage.removeItem('vanillajs_note');
    storageStatus.textContent = '🗑️ Cleared';
  });

  // --- Todo List ---
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');
  const todoCountEl = document.getElementById('todo-count');
  const todoClear = document.getElementById('todo-clear');

  let todos = JSON.parse(localStorage.getItem('vanillajs_todos') || '[]');

  function saveTodos() {
    localStorage.setItem('vanillajs_todos', JSON.stringify(todos));
    updateTodoCount();
  }

  function updateTodoCount() {
    const pending = todos.filter(t => !t.done).length;
    todoCountEl.textContent = `${todos.length} item${todos.length !== 1 ? 's' : ''} · ${pending} pending`;
  }

  function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
      const li = document.createElement('li');
      if (todo.done) li.classList.add('done');

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = todo.done;
      checkbox.addEventListener('change', () => {
        todos[index].done = checkbox.checked;
        li.classList.toggle('done', checkbox.checked);
        saveTodos();
      });

      const span = document.createElement('span');
      span.className = 'todo-text';
      span.textContent = todo.text;

      const removeBtn = document.createElement('button');
      removeBtn.className = 'remove-btn';
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
      });

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(removeBtn);
      todoList.appendChild(li);
    });
    updateTodoCount();
  }

  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;
    todos.push({ text, done: false });
    saveTodos();
    renderTodos();
    todoInput.value = '';
  });

  todoClear.addEventListener('click', () => {
    todos = [];
    saveTodos();
    renderTodos();
  });

  renderTodos();


  // ================================================
  // SECTION 4: FETCH API
  // ================================================

  // --- Random User ---
  const fetchUserBtn = document.getElementById('fetch-user-btn');
  const userCard = document.getElementById('user-card');
  const userAvatar = document.getElementById('user-avatar');
  const userName = document.getElementById('user-name');
  const userEmail = document.getElementById('user-email');
  const userLocation = document.getElementById('user-location');

  fetchUserBtn.addEventListener('click', async () => {
    userCard.classList.add('loading');
    fetchUserBtn.disabled = true;
    fetchUserBtn.textContent = '⏳ Fetching...';

    try {
      const response = await fetch('https://randomuser.me/api/');
      const data = await response.json();
      const user = data.results[0];

      userAvatar.src = user.picture.large;
      userAvatar.alt = `${user.name.first} ${user.name.last}`;
      userName.textContent = `${user.name.first} ${user.name.last}`;
      userEmail.textContent = `📧 ${user.email}`;
      userLocation.textContent = `📍 ${user.location.city}, ${user.location.country}`;
    } catch (err) {
      userName.textContent = '❌ Failed to fetch';
      userEmail.textContent = 'Check your internet connection';
      userLocation.textContent = '';
    }

    userCard.classList.remove('loading');
    fetchUserBtn.disabled = false;
    fetchUserBtn.textContent = '🔄 Fetch Random User';
  });

  // --- Dad Joke ---
  const fetchJokeBtn = document.getElementById('fetch-joke-btn');
  const jokeText = document.getElementById('joke-text');

  fetchJokeBtn.addEventListener('click', async () => {
    fetchJokeBtn.disabled = true;
    fetchJokeBtn.textContent = '⏳ Loading...';
    jokeText.textContent = '🤔 Thinking of a good one...';

    try {
      const response = await fetch('https://icanhazdadjoke.com/', {
        headers: { 'Accept': 'application/json' }
      });
      const data = await response.json();
      jokeText.textContent = `"${data.joke}"`;
    } catch (err) {
      jokeText.textContent = '❌ Could not fetch joke. Try again!';
    }

    fetchJokeBtn.disabled = false;
    fetchJokeBtn.textContent = '😄 Get a Joke';
  });


  // ================================================
  // SECTION 5: JS ANIMATIONS
  // ================================================

  // --- Particle Burst ---
  const particleBox = document.getElementById('particle-box');
  const particleColors = ['#7c5cfc', '#00d4ff', '#f97316', '#ec4899', '#10b981', '#f59e0b'];

  particleBox.addEventListener('click', (e) => {
    const rect = particleBox.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      particle.style.backgroundColor = particleColors[Math.floor(Math.random() * particleColors.length)];

      const size = Math.random() * 8 + 4;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';

      particleBox.appendChild(particle);

      const angle = (Math.random() * 360) * Math.PI / 180;
      const distance = Math.random() * 120 + 40;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;

      particle.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
      ], {
        duration: 600 + Math.random() * 400,
        easing: 'cubic-bezier(0, 0.9, 0.57, 1)',
        fill: 'forwards'
      }).onfinish = () => particle.remove();
    }
  });

  // --- Animated Progress Bar ---
  const progressBar = document.getElementById('progress-bar');
  const progressLabel = document.getElementById('progress-label');
  const progressBtn = document.getElementById('progress-btn');
  let currentProgress = 0;

  progressBtn.addEventListener('click', () => {
    const target = Math.random() * 100;

    function animateProgress() {
      currentProgress += (target - currentProgress) * 0.06;

      if (Math.abs(target - currentProgress) < 0.5) {
        currentProgress = target;
      }

      progressBar.style.width = currentProgress + '%';
      progressLabel.textContent = Math.round(currentProgress) + '%';

      if (Math.abs(target - currentProgress) > 0.5) {
        requestAnimationFrame(animateProgress);
      }
    }

    requestAnimationFrame(animateProgress);
  });

  // --- Flip Cards ---
  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });


  // ================================================
  // SECTION 6: TIMERS & INTERVALS
  // ================================================

  // --- Stopwatch ---
  const swDisplay = document.getElementById('stopwatch-display');
  const swStart = document.getElementById('sw-start');
  const swStop = document.getElementById('sw-stop');
  const swReset = document.getElementById('sw-reset');
  const swLapBtn = document.getElementById('sw-lap');
  const swLaps = document.getElementById('sw-laps');

  let swInterval = null;
  let swStartTime = 0;
  let swElapsed = 0;
  let swRunning = false;
  let lapCount = 0;

  function formatTime(ms) {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const centis = Math.floor((ms % 1000) / 10);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(centis).padStart(2, '0')}`;
  }

  swStart.addEventListener('click', () => {
    if (swRunning) return;
    swRunning = true;
    swStartTime = Date.now() - swElapsed;
    swLapBtn.disabled = false;

    swInterval = setInterval(() => {
      swElapsed = Date.now() - swStartTime;
      swDisplay.textContent = formatTime(swElapsed);
    }, 10);
  });

  swStop.addEventListener('click', () => {
    if (!swRunning) return;
    swRunning = false;
    clearInterval(swInterval);
  });

  swReset.addEventListener('click', () => {
    swRunning = false;
    clearInterval(swInterval);
    swElapsed = 0;
    swDisplay.textContent = '00:00.00';
    swLaps.innerHTML = '';
    swLapBtn.disabled = true;
    lapCount = 0;
  });

  swLapBtn.addEventListener('click', () => {
    if (!swRunning) return;
    lapCount++;
    const li = document.createElement('li');
    li.innerHTML = `<span>Lap ${lapCount}</span><span>${formatTime(swElapsed)}</span>`;
    swLaps.insertBefore(li, swLaps.firstChild);
  });

  // --- Countdown ---
  const cdInput = document.getElementById('cd-input');
  const cdDisplay = document.getElementById('cd-display');
  const cdCircle = document.getElementById('cd-circle');
  const cdStart = document.getElementById('cd-start');
  const cdReset = document.getElementById('cd-reset');

  let cdInterval = null;
  let cdRunning = false;
  const circumference = 2 * Math.PI * 54; // r=54

  // Set initial stroke
  cdCircle.style.strokeDasharray = circumference;
  cdCircle.style.strokeDashoffset = 0;

  cdInput.addEventListener('input', () => {
    if (!cdRunning) {
      cdDisplay.textContent = cdInput.value || '0';
      cdCircle.style.strokeDashoffset = 0;
    }
  });

  cdStart.addEventListener('click', () => {
    if (cdRunning) return;
    const totalSeconds = parseInt(cdInput.value, 10);
    if (!totalSeconds || totalSeconds <= 0) return;

    cdRunning = true;
    let remaining = totalSeconds;
    cdDisplay.textContent = remaining;

    cdInterval = setInterval(() => {
      remaining--;
      cdDisplay.textContent = Math.max(remaining, 0);

      // Update ring
      const progress = 1 - (remaining / totalSeconds);
      cdCircle.style.strokeDashoffset = circumference * progress;

      if (remaining <= 0) {
        clearInterval(cdInterval);
        cdRunning = false;
        cdDisplay.textContent = '🎉';

        // Flash animation
        cdDisplay.style.animation = 'shake 0.5s ease';
        setTimeout(() => { cdDisplay.style.animation = ''; }, 500);
      }
    }, 1000);
  });

  cdReset.addEventListener('click', () => {
    clearInterval(cdInterval);
    cdRunning = false;
    cdDisplay.textContent = cdInput.value || '10';
    cdCircle.style.strokeDashoffset = 0;
  });


  // ================================================
  // SMOOTH SCROLL for anchor links
  // ================================================
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  // ================================================
  // HIDE SCROLL INDICATOR on scroll
  // ================================================
  const scrollIndicator = document.getElementById('scroll-indicator');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.pointerEvents = 'none';
    } else {
      scrollIndicator.style.opacity = '1';
      scrollIndicator.style.pointerEvents = 'auto';
    }
  }, { passive: true });


  console.log('%c🎉 Vanilla JS Playground loaded — zero dependencies!', 'color: #7c5cfc; font-size: 16px; font-weight: bold;');

}); // end DOMContentLoaded
