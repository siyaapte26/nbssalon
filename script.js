document.addEventListener("DOMContentLoaded", function () {
   
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("open");
        });
    }

   
    const slides = [
        {
            src: "./images/hair2.jpeg",
            alt: "NB's Salon hair styling showcase",
            caption: "Hair Styling & Colour"
        },
        {
            src: "./images/hair5.jpeg",
            alt: "NB's Salon hair styling showcase",
            caption: "Hair Styling & Colour"
        },
        {
            src: "./images/nail1.jpeg",
            alt: "Acrylic and gel nail extensions at NB's Salon",
            caption: "Acrylic & Gel Nail Art"
        },
        {
            src: "./images/nail3.jpeg",
            alt: "Acrylic and gel nail extensions at NB's Salon",
            caption: "Acrylic & Gel Nail Art"
        },
        {
            src: "./images/makeup.jpeg",
            alt: "Bridal and party makeup at NB's Salon",
            caption: "Bridal & Party Makeup"
        },
        {
            src: "./images/men2.jpeg",
            alt: "Men's Hair & Styling",
            caption: "Men's Hair & Styling"
        }
    ];

    const sliderImage = document.getElementById("slider-image");
    const sliderCaption = document.getElementById("slider-caption");
    const prevButton = document.getElementById("prev-slide");
    const nextButton = document.getElementById("next-slide");
    let currentIndex = 0;

    function updateSlide(index) {
        if (sliderImage && sliderCaption) {
            sliderImage.setAttribute("src", slides[index].src);
            sliderImage.setAttribute("alt", slides[index].alt);
            sliderCaption.textContent = slides[index].caption;
        }
    }

    if (prevButton && nextButton && sliderImage) {
        prevButton.addEventListener("click", function () {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlide(currentIndex);
        });

        nextButton.addEventListener("click", function () {
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlide(currentIndex);
        });
    }

    const filterButtons = document.querySelectorAll(".filter-btn");
    const rateCategories = document.querySelectorAll(".rate-category");

    if (filterButtons.length > 0 && rateCategories.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const selectedCategory = e.currentTarget.getAttribute("data-category");

               
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                e.currentTarget.classList.add("active");

               
                for (let k = 0; k < rateCategories.length; k++) {
                    const group = rateCategories[k].getAttribute("data-group");
                    if (selectedCategory === "all" || group === selectedCategory) {
                        rateCategories[k].classList.remove("hidden");
                    } else {
                        rateCategories[k].classList.add("hidden");
                    }
                }
            });
        }
    }
});