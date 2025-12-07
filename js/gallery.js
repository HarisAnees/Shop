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


        // Media URLs - Replace these with your own images and videos
        const mediaUrls = [
            
            
            'images/name.png',
            'images/coffee beans.jpg',
            'images/beans.jpg',
            'images/seed.png',
            'images/hero.png',
            'images/heart.jpg',
            'images/slider1.jpg',
            'images/blog.jpg',
            'images/workshop.jpg',
            'images/equipment.jpg',
            'images/cups.jpg',
            'images/services.png',
            'images/Espresso.jpg',
            'images/art.jpg',
            'images/americano coffee.png',
            'images/Classic Cappuccino.png',
            'images/gal.jpg',
            'images/gall2.png',
            'images/capp.jpg',
            'images/cup-of-coffee.jpg',
            'images/hot chocolate with.jpg',
            'images/Holiday.jpeg',
            'images/slider2.jpg',
            'images/espresso coffee.png',
            'images/hazelnut latte.png',
            'images/flat white.png',
            'images/tea.png',
            'images/Kashmiri Chai.png',
            'images/green tea.png',
            'images/spanish lattee.png',
            'images/Affogato.png',
             'images/iced mocha.png',
            'images/Mocha Frappe.png',
            'images/cold brew.png',
            'images/cold coffee.png',
            'images/fresh juice.png',
            'images/fresh lemonade.png',
            'images/mocha coffee.png',
            'images/rain & coffee.jpg',
            'images/Chocolate Chip Cookie.png',
            'images/chocolate-cake.jpg',
            'images/Butter Croissant.png',
            'images/bread.png',
            'images/waffles.jpg',
            'videos/brawto.mp4'
            
        ];

        let currentIndex = 0;

        let preloadedVideos = {};
        function preloadVideo(url) {
            if (!preloadedVideos[url]) {
                const video = document.createElement('video');
                video.src = url;
                video.type = 'video/mp4';
                video.preload = 'auto';
                video.style.display = 'none';
                document.body.appendChild(video);
                preloadedVideos[url] = true;
            }
        }

        function swapMedia() {
            const mediaContainer = document.getElementById('media-container');
            mediaContainer.innerHTML = '';
            const url = mediaUrls[currentIndex];
            const nextUrl = mediaUrls[(currentIndex + 1) % mediaUrls.length];
            const isImg = /\.(jpg|jpeg|png|gif)$/i.test(url);
            for (let i = 0; i < 4; i++) {
                if (isImg) {
                    const img = document.createElement('img');
                    img.src = url;
                    mediaContainer.appendChild(img);
                } else {
                    const video = document.createElement('video');
                    const source = document.createElement('source');
                    source.src = url;
                    source.type = 'video/mp4';
                    video.autoplay = true;
                    video.muted = true;
                    video.loop = true;
                    ( i > 0 ) ? video.style.opacity = currentOpacity : '';
                    video.appendChild(source);
                    mediaContainer.appendChild(video);
                    preloadVideo(nextUrl);
                }
            }
            currentIndex = (currentIndex + 1) % mediaUrls.length;
        }
        
        let espressoMachine = document.querySelector(".espresso-machine");
        document.querySelector("#media-container").addEventListener('click', (e)=>{
            e.preventDefault();
            if (espressoMachine.classList.contains("on")) {
                espressoMachine.classList.remove('on');
                currentIndex = 0;
            }
            (currentIndex == 40) ? currentIndex++ : '';
            swapMedia();
        });
        
        espressoMachine.addEventListener('click', ()=>{
            if (espressoMachine.classList.contains("on")) {
                espressoMachine.classList.remove('on');
                currentIndex =0;
                swapMedia();
            } else {
                espressoMachine.classList.add('on');
                currentIndex = 44;
                swapMedia();
            }
        });

        let currentOpacity = 1;
        document.querySelector("input#opacity").addEventListener("input", (e) => {
            currentOpacity = e.target.value;
            let bgTarget = document.querySelectorAll("video");
            for (let i = 1; i < bgTarget.length; i++) {
                bgTarget[i].style.opacity = currentOpacity;
            }
        });

        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.padding = '0.5rem 0';
                navbar.style.backgroundColor = 'rgba(14, 14, 14, 0.98)';
            } else {
                navbar.style.padding = '1rem 0';
                navbar.style.backgroundColor = 'rgba(14, 14, 14, 0.95)';
            }
        });

        // Initialize with first media
        swapMedia();
    