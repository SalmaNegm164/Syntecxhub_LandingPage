document.addEventListener('DOMContentLoaded', function() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (hamburgerBtn && navMenu) {
        // تبديل عرض القائمة عند النقر على أيقونة الهمبرغر
        hamburgerBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // إغلاق القائمة عند النقر على أي رابط (لتصفح سلس)
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const reviewCarousel = document.getElementById('reviewCarousel');
    if (reviewCarousel) {
        // إنشاء مثيل Bootstrap Carousel
        const carousel = new bootstrap.Carousel(reviewCarousel, {
            interval: 5000, 
            wrap: true      
        });
    }
});