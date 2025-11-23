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

//+- ----toggle------//
document.querySelectorAll(".accordion-header").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    const wrapper = item.parentElement;
    const body = item.querySelector(".accordion-body");
    const icon = button.querySelector(".acc-icon");

    // Close other items
    document.querySelectorAll(".accordion-wrapper").forEach(w => {
      if (w !== wrapper) {
        w.classList.remove("active");
        w.querySelector(".accordion-item").classList.remove("active");
        w.querySelector(".accordion-body").style.maxHeight = null;
        w.querySelector(".acc-icon").textContent = "+";
      }
    });

    // Toggle current
    wrapper.classList.toggle("active"); // adds 2px gap
    item.classList.toggle("active");

    if (item.classList.contains("active")) {
      body.style.maxHeight = body.scrollHeight + "px";
      icon.textContent = "-";
    } else {
      body.style.maxHeight = null;
      icon.textContent = "+";
    }
  });
});