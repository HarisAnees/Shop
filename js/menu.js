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


// Update active nav link on scroll
        window.addEventListener('scroll', function() {
            const sections = document.querySelectorAll('.menu-section, .karachi-special');
            const navLinks = document.querySelectorAll('.menu-nav a');
            
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (pageYOffset >= sectionTop - 150) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });
        
        // Coffee Creation Station JS
       document.addEventListener("DOMContentLoaded", function () {
    const optionItems = document.querySelectorAll(".option-item");
    const cup = document.querySelector(".cup");
    const title = document.querySelector(".title");
    const description = document.getElementById("coffee-description");

    // Coffee descriptions
    const coffeeDescriptions = {
        espresso: "A concentrated coffee beverage brewed by forcing a small amount of nearly boiling water under pressure through finely-ground coffee beans.",
        americano: "Espresso shots topped with hot water to produce a light layer of crema, similar to traditional drip coffee.",
        cappuccino: "Equal parts espresso, steamed milk, and rich foam for a bold yet balanced coffee experience.",
        latte: "Smooth espresso blended with steamed milk and a light layer of foam. Our most popular coffee choice.",
        "spanish-latte": "Espresso with steamed milk and sweet condensed milk for a rich, creamy, and sweet coffee experience.",
        mocha: "Rich chocolate syrup, espresso and steamed milk, topped with whipped cream for a decadent treat.",
        "iced-latte": "Our signature latte served over ice for a refreshing, creamy coffee experience.",
        "iced-americano": "Espresso shots topped with cold water and ice for a refreshing, bold coffee.",
        "cold-coffee": "Classic blended coffee with milk, sugar, and ice for a creamy, refreshing drink.",
        frappe: "Blended ice coffee with milk, sweetener, and optional flavorings for a creamy, frozen treat.",
        "mocha-frappe": "Rich chocolate, espresso and milk blended with ice, topped with whipped cream.",
        "caramel-iced-latte": "Espresso with cold milk, caramel syrup and ice, topped with whipped cream.",
        "flat-white": "Stronger than a latte but creamier than a cappuccino — perfect for rich coffee flavor with smooth milk.",
        affogato: "A trendy dessert-style coffee — rich espresso poured over vanilla ice cream.",
        "hazelnut-latte": "Espresso with steamed milk and hazelnut syrup for a sweet, nutty coffee experience."
    };

    // Coffee Types
    const coffeeTypes = [
        "espresso","americano","cappuccino","latte","spanish-latte","mocha",
        "iced-latte","iced-americano","cold-coffee","frappe","mocha-frappe",
        "caramel-iced-latte","flat-white","affogato","hazelnut-latte"
    ];

    // Load default coffee
    setCoffeeType("espresso");

    optionItems.forEach(item => {
        item.addEventListener("click", function () {
            optionItems.forEach(opt => opt.classList.remove("active"));

            this.classList.add("active");
            const coffeeType = this.getAttribute("data-coffee");

            setCoffeeType(coffeeType);
        });
    });

    function setCoffeeType(type) {
        // Remove previous coffee types
        coffeeTypes.forEach(c => cup.classList.remove(c));

        // Apply selected coffee type
        cup.classList.add(type);

        // Fix display name formatting
        let displayName = type.replace(/-/g, " ");
        displayName = displayName.replace(/\b\w/g, c => c.toUpperCase());

        title.textContent = displayName;

        // Update description
        description.textContent = coffeeDescriptions[type] || "A delicious coffee creation.";
    }
});