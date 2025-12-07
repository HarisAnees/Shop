 // Header Scroll
let nav = document.querySelector(".navbar");
window.onscroll = function () {
    if(document.documentElement.scrollTop > 50){
        nav.classList.add("header-scrolled");
    } else {
        nav.classList.remove("header-scrolled");
    }
}

// nav hide
let navBar = document.querySelectorAll(".nav-link");
let navCollapse = document.querySelector(".navbar-collapse.collapse");
navBar.forEach(function(a){
    a.addEventListener("click", function(){
        navCollapse.classList.remove("show");
    });
});

 
 
 
 document.addEventListener('DOMContentLoaded', function() {
            const carousel = document.querySelector('.carousel');
            const articles = document.querySelectorAll('.carousel article');
            const pauseBtn = document.getElementById('pauseBtn');
            const playBtn = document.getElementById('playBtn');
            
            // Function to pause the carousel
            function pauseCarousel() {
                articles.forEach(article => {
                    article.style.animationPlayState = 'paused';
                });
            }
            
            // Function to play the carousel
            function playCarousel() {
                articles.forEach(article => {
                    article.style.animationPlayState = 'running';
                });
            }
            
            // Pause on hover
            carousel.addEventListener('mouseenter', pauseCarousel);
            
            // Resume when mouse leaves
            carousel.addEventListener('mouseleave', playCarousel);
            
            // Button controls
            pauseBtn.addEventListener('click', pauseCarousel);
            playBtn.addEventListener('click', playCarousel);
        });