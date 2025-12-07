// navbar js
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



//  slider js
 // Exact JavaScript from the reference
        let next = document.querySelector('.next');
        let prev = document.querySelector('.prev');

        next.addEventListener('click', function() {
            let items = document.querySelectorAll('.item');
            document.querySelector('.slide').appendChild(items[0]);
        })

        prev.addEventListener('click', function() {
            let items = document.querySelectorAll('.item');
            document.querySelector('.slide').prepend(items[items.length - 1]);
        })

        // Optional: Add auto-slide functionality
        let autoSlideInterval;
        
        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                let items = document.querySelectorAll('.item');
                document.querySelector('.slide').appendChild(items[0]);
            }, 10000); // Change slide every 9 seconds
        }
        
        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
        }
        
        // Start auto-slide on page load
        document.addEventListener('DOMContentLoaded', startAutoSlide);
        
        // Pause auto-slide on hover
        const sliderContainer = document.querySelector('.slider-container');
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
        
        // Pause auto-slide when using navigation buttons
        next.addEventListener('click', () => {
            stopAutoSlide();
            setTimeout(startAutoSlide, 20000); // Restart after 20 seconds
        });
        
        prev.addEventListener('click', () => {
            stopAutoSlide();
            setTimeout(startAutoSlide, 20000); // Restart after 20 seconds
        });


        







// counter design

        // Coffee Counter Script - Just copy and paste this
        document.addEventListener("DOMContentLoaded", function() {
            function startCoffeeCounter() {
                function counter(id, start, end, duration) {
                    let obj = document.getElementById(id),
                        current = start,
                        range = end - start,
                        increment = end > start ? 1 : -1,
                        step = Math.abs(Math.floor(duration / range)),
                        timer = setInterval(() => {
                            current += increment;
                            obj.textContent = current.toLocaleString();
                            if (current == end) {
                                clearInterval(timer);
                            }
                        }, step);
                }
                
                counter("coffee-counter-1", 0, 1287, 3000);
                counter("coffee-counter-2", 100, 5786, 2500);
                counter("coffee-counter-3", 0, 1440, 3000);
                counter("coffee-counter-4", 0, 7110, 3000);
            }
            
            // Start when counter is in viewport
            const coffeeCounter = document.querySelector('.coffee-counter');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        startCoffeeCounter();
                        observer.unobserve(coffeeCounter);
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(coffeeCounter);
        });






// blog cards

      document.addEventListener('DOMContentLoaded', function() {
            // Force paragraph visibility
            const paragraphs = document.querySelectorAll('.card-text');
            paragraphs.forEach(p => {
                p.style.color = '#5d4037';
                p.style.opacity = '1';
                p.style.visibility = 'visible';
            });
            
            // Initialize carousel with fade effect
            const carousel = new bootstrap.Carousel('#coffeeCarousel', {
                interval: 5000,
                wrap: true
            });
        });


        //  processes cards

         
        // Add hover effect for cards
        document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.card');
            
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.zIndex = '10';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.zIndex = '1';
                });
            });
        });
    

        