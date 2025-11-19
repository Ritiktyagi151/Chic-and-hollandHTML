
        // FIX 1: 'DOMContentLoaded' ko 'load' se badlein
        // Isse script image (logo) load hone ke baad chalegi aur height sahi calculate hogi
        window.addEventListener("load", () => {
            const mobileMenuButton = document.getElementById("mobile-menu-button");
            const mobileMenu = document.getElementById("mobile-menu");
            const topBar = document.getElementById("top-bar");
            const body = document.body;

            console.log("Mobile Menu Button:", mobileMenuButton);
            console.log("Mobile Menu:", mobileMenu);
            console.log("Top Bar:", topBar);

            if (topBar) {
                // Ab 'topBar.offsetHeight' hamesha sahi height dega
                const navbarHeight = topBar.offsetHeight + (window.innerWidth >= 1024 ? 40 : 0);
                console.log("Navbar height:", navbarHeight);
                body.style.paddingTop = navbarHeight + 'px';

                // FIX 2: Yeh lines zaroori hain taaki menu navbar ke niche se khule
                // Pichle code mein yeh lines missing thin
                if (mobileMenu) {
                    mobileMenu.style.top = navbarHeight + 'px';
                    mobileMenu.style.height = `calc(100vh - ${navbarHeight}px)`;
                }
            }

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
