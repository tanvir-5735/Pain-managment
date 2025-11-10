document.addEventListener('DOMContentLoaded', () => {
        const hamburgerBtn = document.getElementById('hamburger_btn');
        const mobileMenu = document.getElementById('mobile_nav_menu');

        if (hamburgerBtn && mobileMenu) {
            hamburgerBtn.addEventListener('click', function(event) {
                // Prevent the click from immediately closing the menu if there's an outside-click listener
                event.stopPropagation(); 
                
                // Toggle the 'is_open' class on the menu container
                mobileMenu.classList.toggle('is_open');
                
                 
            });

            // Optional: Close the menu when the user clicks anywhere else on the document
            document.addEventListener('click', function(event) {
                if (mobileMenu.classList.contains('is_open') && 
                    !mobileMenu.contains(event.target) && 
                    event.target !== hamburgerBtn) {
                    
                    mobileMenu.classList.remove('is_open');
                }
            });
        }
    });