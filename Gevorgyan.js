document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const indicators = document.querySelectorAll('.indicator');
    const toggleAutoBtn = document.getElementById('toggleAuto');
    
    let currentSlide = 0;
    let autoPlay = true;
    let slideInterval;
    
    // Инициализация слайдера
    function initSlider() {
        updateSlider();
        if (autoPlay) {
            startAutoPlay();
        }
    }
    
    // Обновление позиции слайдера
    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 25}%)`;
        
        // Обновление индикаторов
        indicators.forEach((indicator, index) => {
            if (index === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }
    
    // Переход к следующему слайду
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    }
    
    // Переход к предыдущему слайду
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlider();
    }
    
    // Запуск автоматического переключения
    function startAutoPlay() {
        slideInterval = setInterval(nextSlide, 5000);
        toggleAutoBtn.textContent = 'Включена';
    }
    
    // Остановка автоматического переключения
    function stopAutoPlay() {
        clearInterval(slideInterval);
        toggleAutoBtn.textContent = 'Выключена';
    }
    
    // Переключение автопрокрутки
    function toggleAutoPlay() {
        autoPlay = !autoPlay;
        if (autoPlay) {
            startAutoPlay();
        } else {
            stopAutoPlay();
        }
    }
    
    // Обработчики событий
    nextBtn.addEventListener('click', function() {
        nextSlide();
        if (autoPlay) {
            // Перезапускаем интервал при ручном переключении
            stopAutoPlay();
            startAutoPlay();
        }
    });
    
    prevBtn.addEventListener('click', function() {
        prevSlide();
        if (autoPlay) {
            // Перезапускаем интервал при ручном переключении
            stopAutoPlay();
            startAutoPlay();
        }
    });
    
    indicators.forEach(indicator => {
        indicator.addEventListener('click', function() {
            currentSlide = parseInt(this.getAttribute('data-index'));
            updateSlider();
            
            if (autoPlay) {
                // Перезапускаем интервал при ручном переключении
                stopAutoPlay();
                startAutoPlay();
            }
        });
    });
    
    toggleAutoBtn.addEventListener('click', toggleAutoPlay);
    
    // Инициализация слайдера
    initSlider();
});