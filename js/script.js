// ==================== Toggle Mobile Menu ====================
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open"); // ✅ Toggle the 'open' class to show/hide mobile menu
}

// ==================== Change Header Background on Scroll ====================
window.addEventListener("scroll", function() {
  const header = document.querySelector(".main-header");
  header.classList.toggle("scrolled", window.scrollY > 50); // ✅ Add 'scrolled' class when user scrolls down more than 50px
});
  
 