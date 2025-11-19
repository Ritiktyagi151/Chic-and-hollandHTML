
    document.addEventListener("DOMContentLoaded", () => {
      const mobileMenuButton = document.getElementById("mobile-menu-button");
      const mobileMenu = document.getElementById("mobile-menu");

      console.log("Mobile Menu Button:", mobileMenuButton);
      console.log("Mobile Menu:", mobileMenu);

      // Mobile menu toggle - FIXED (Enhanced with preventDefault for safety)
      if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log("Button clicked!");
          mobileMenu.classList.toggle("active");
        });
      } else {
        console.error("Mobile menu elements not found!");
      }

      // Mobile dropdown toggle
      const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
      dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const dropdown = toggle.nextElementSibling;
          toggle.classList.toggle('active');
          dropdown.classList.toggle('active');
        });
      });

      // Close mobile menu when clicking outside - FIXED SYNTAX ERROR
      document.addEventListener('click', (e) => {
        if (mobileMenu && mobileMenu.classList.contains('active') &&
          !mobileMenu.contains(e.target) &&
          e.target !== mobileMenuButton &&
          !mobileMenuButton.contains(e.target)) {
          mobileMenu.classList.remove('active');

          // Also close any open dropdowns
          const dropdowns = document.querySelectorAll('.mobile-dropdown.active');
          dropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');
          });

          const activeToggles = document.querySelectorAll('.dropdown-toggle.active');
          activeToggles.forEach(toggle => {
            toggle.classList.remove('active');
          });
        }
      });

      // Close mobile menu when clicking on a link
      const mobileLinks = document.querySelectorAll('.mobile-nav a[href]');
      mobileLinks.forEach(link => {
        if (!link.classList.contains('dropdown-toggle')) {
          link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
          });
        }
      });
    });
 