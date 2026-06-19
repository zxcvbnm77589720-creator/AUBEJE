document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Theme Toggle (Dark/Light)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('i');
  
  // Check localStorage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    showToast(`테마가 ${newTheme === 'dark' ? '다크 모드' : '라이트 모드'}로 변경되었습니다.`);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'ri-sun-line';
    } else {
      themeIcon.className = 'ri-moon-line';
    }
  }

  // ==========================================
  // 2. Typewriter Effect
  // ==========================================
  const words = ['프론트엔드 개발자', 'UI/UX 디자이너', '문제 해결사', '배움을 멈추지 않는 창작자'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeTarget = document.getElementById('typewriter');
  const typingSpeed = 150;
  const deletingSpeed = 75;
  const delayBetweenWords = 2000;

  function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      typeTarget.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typeTarget.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let currentSpeed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      currentSpeed = delayBetweenWords;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      currentSpeed = 500; // brief pause before next word
    }

    setTimeout(type, currentSpeed);
  }

  if (typeTarget) {
    type();
  }

  // ==========================================
  // 3. Scroll Reveal & Skill Progress Bar Fill
  // ==========================================
  const reveals = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.skill-bar-fill');

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If it contains skill bars, animate them
        const bars = entry.target.querySelectorAll('.skill-bar-fill');
        if (bars.length > 0) {
          bars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
          });
        }
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });

  // ==========================================
  // 4. Clipboard Copy (Email)
  // ==========================================
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const emailText = document.getElementById('email-value').innerText;
      
      navigator.clipboard.writeText(emailText).then(() => {
        showToast('이메일 주소가 클립보드에 복사되었습니다! 🚀');
      }).catch(err => {
        console.error('클립보드 복사 실패:', err);
      });
    });
  }

  // ==========================================
  // 5. Contact Form Submission
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      if (name && email && message) {
        showToast('메시지가 성공적으로 전송되었습니다! 곧 연락드리겠습니다. ✨');
        contactForm.reset();
      } else {
        showToast('모든 필드를 입력해 주세요.');
      }
    });
  }

  // ==========================================
  // 6. Navigation Link Highlighting on Scroll
  // ==========================================
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  // Helper variable for Nav Height check
  const rootStyles = getComputedStyle(document.documentElement);
  const navHeightText = rootStyles.getPropertyValue('--nav-height').trim();
  const navHeight = parseInt(navHeightText) || 80;

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= (sectionTop - navHeight - 100)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').substring(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // Toast Notification System
  // ==========================================
  function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
});
