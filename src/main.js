document.addEventListener('DOMContentLoaded', () => {
  // Инициализация иконок Lucide
  lucide.createIcons();

  // Скролл для хедера (эффект при прокрутке)
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
          header.style.padding = '12px 0';
          header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
      } else {
          header.style.padding = '20px 0';
          header.style.boxShadow = 'none';
      }
  });

  // Плавный скролл по якорям
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
              target.scrollIntoView({
                  behavior: 'smooth'
              });
          }
      });
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('careerForm');
  const phoneInput = document.getElementById('userPhone');
  const captchaText = document.getElementById('captcha-question');
  const statusDiv = document.getElementById('formStatus');

  // Генерируем капчу
  let num1 = Math.floor(Math.random() * 10) + 1;
  let num2 = Math.floor(Math.random() * 10) + 1;
  let correctAnswer = num1 + num2;
  captchaText.innerText = `${num1} + ${num2}`;

  // Валидация телефона (только цифры и спец-символы для набора)
  phoneInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^\d+]/g, '');
  });

  form.addEventListener('submit', (e) => {
      e.preventDefault();

      const userAnswer = document.getElementById('captcha-answer').value;

      if (parseInt(userAnswer) !== correctAnswer) {
          statusDiv.innerText = "Ошибка капчи. Попробуйте снова.";
          statusDiv.className = "form-status error";
          return;
      }

      // Имитация AJAX
      const btn = document.getElementById('submitBtn');
      btn.innerText = "Отправка...";
      btn.disabled = true;

      setTimeout(() => {
          statusDiv.innerText = "Спасибо! Заявка успешно отправлена. Мы свяжемся с вами.";
          statusDiv.className = "form-status success";
          form.reset();
          btn.innerHTML = '<span>Начать сейчас</span> <i data-lucide="send"></i>';
          btn.disabled = false;
          lucide.createIcons();

          // Обновляем капчу для следующего раза
          num1 = Math.floor(Math.random() * 10) + 1;
          num2 = Math.floor(Math.random() * 10) + 1;
          correctAnswer = num1 + num2;
          captchaText.innerText = `${num1} + ${num2}`;
      }, 1500);
  });
});
// Вставьте этот код внутрь DOMContentLoaded

// --- Мобильное меню ---
const burger = document.querySelector('.burger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const mobileLinks = document.querySelectorAll('.mobile-menu__link');

const toggleMenu = () => {
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
};

burger.addEventListener('click', toggleMenu);
closeMenu.addEventListener('click', toggleMenu);

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// --- Cookie Popup ---
const cookiePopup = document.getElementById('cookiePopup');
const acceptBtn = document.getElementById('acceptCookies');

// Проверка localStorage
if (!localStorage.getItem('cookiesAccepted')) {
    setTimeout(() => {
        cookiePopup.classList.add('active');
    }, 2000);
}

acceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', 'true');
    cookiePopup.classList.remove('active');
});