const menuToggle = document.querySelector('.header__menu-toggle');
      const header = document.querySelector('.header');

      menuToggle.addEventListener('click', () => {
        header.classList.toggle('menu-open');
      });