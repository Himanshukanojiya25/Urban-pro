document.addEventListener('DOMContentLoaded', function() {
    // Sample service data
    const services = [
        {
            id: 1,
            title: "Home Cleaning",
            description: "Professional cleaning service for your entire home",
            price: "₹499",
            image: "Images/homeCleaning.jpg"
        },
        {
            id: 2,
            title: "AC Service & Repair",
            description: "Expert AC servicing to keep you cool all summer",
            price: "₹599",
            image: "Images/acRepair.jpg"
        },
        {
            id: 3,
            title: "Plumbing Services",
            description: "Fix leaks, clogs and all plumbing issues",
            price: "₹399",
            image: "Images/plumbing.jpg"
        },
        {
            id: 4,
            title: "Electrician Services",
            description: "Wiring, fittings and all electrical solutions",
            price: "₹449",
            image: "Images/electric.jpg"
        },
        {
            id: 5,
            title: "Pest Control",
            description: "Get rid of pests with our effective treatments",
            price: "₹699",
            image: "Images/pest.jpg"
        },
        {
            id: 6,
            title: "Carpentry Services",
            description: "Furniture repair and custom carpentry work",
            price: "₹549",
            image: "Images/carpenter.jpg"
        },
        {
            id: 7,
            title: "Beauty Services",
            description: "At-home salon services for men and women",
            price: "₹799",
            image: "Images/beauty.jpg"
        },
        {
            id: 8,
            title: "Appliance Repair",
            description: "Fix your washing machine, refrigerator and more",
            price: "₹649",
            image: "Images/Appliance.jpg"
        }
    ];

    // Sample testimonials data
    const testimonials = [
        {
            id: 1,
            text: "UrbanPro's cleaning service was exceptional! The professional was punctual and did a thorough job. My home has never been cleaner.",
            author: "Priya Sharma",
            role: "Homeowner",
            image: "Images/test1.jpg"
        },
        {
            id: 2,
            text: "The electrician fixed all my wiring issues quickly and explained everything clearly. Highly recommend their services!",
            author: "Rahul Patel",
            role: "Apartment Owner",
            image: "Images/test2.jpg"
        },
        {
            id: 3,
            text: "I've used their beauty services multiple times and always had a great experience. The professionals are skilled and friendly.",
            author: "Anjali Mehta",
            role: "Regular Customer",
            image: "Images/test3.jpg"
        }
    ];

    // DOM Elements
    const servicesGrid = document.querySelector('.services-grid');
    const testimonialSlider = document.querySelector('.testimonial-slider');

    // Render Services
    function renderServices() {
        servicesGrid.innerHTML = '';
        services.forEach(service => {
            const serviceCard = document.createElement('div');
            serviceCard.className = 'service-card';
            serviceCard.innerHTML = `
                <div class="service-img">
                    <img src="${service.image}" alt="${service.title}">
                </div>
                <div class="service-info">
                    <h3 class="service-title">${service.title}</h3>
                    <p class="service-desc">${service.description}</p>
                    <p class="service-price">Starting at ${service.price}</p>
                </div>
            `;
            servicesGrid.appendChild(serviceCard);
        });
    }

    // Render Testimonials
    function renderTestimonials() {
        testimonialSlider.innerHTML = '';
        testimonials.forEach(testimonial => {
            const testimonialCard = document.createElement('div');
            testimonialCard.className = 'testimonial-card';
            testimonialCard.innerHTML = `
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="testimonial-author">
                    <div class="author-img">
                        <img src="${testimonial.image}" alt="${testimonial.author}">
                    </div>
                    <div class="author-info">
                        <h4>${testimonial.author}</h4>
                        <p>${testimonial.role}</p>
                    </div>
                </div>
            `;
            testimonialSlider.appendChild(testimonialCard);
        });
    }

    // Initialize Slick Slider for testimonials
    function initTestimonialSlider() {
        $(document).ready(function(){
            $('.testimonial-slider').slick({
                dots: true,
                infinite: true,
                speed: 300,
                slidesToShow: 1,
                adaptiveHeight: true,
                autoplay: true,
                autoplaySpeed: 5000,
                arrows: false
            });
        });
    }

    // Mobile Menu Toggle
    function setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        const authButtons = document.querySelector('.auth-buttons');

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            authButtons.classList.toggle('active');
        });
    }

    // Initialize all functions
    function init() {
        renderServices();
        renderTestimonials();
        setupMobileMenu();
        
        // Load Slick slider CSS and JS dynamically
        const slickCSS = document.createElement('link');
        slickCSS.rel = 'stylesheet';
        slickCSS.href = 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.css';
        document.head.appendChild(slickCSS);
        
        const slickThemeCSS = document.createElement('link');
        slickThemeCSS.rel = 'stylesheet';
        slickThemeCSS.href = 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick-theme.min.css';
        document.head.appendChild(slickThemeCSS);
        
        const slickJS = document.createElement('script');
        slickJS.src = 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.js';
        slickJS.onload = initTestimonialSlider;
        document.body.appendChild(slickJS);
    }

    init();
});