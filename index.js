const track = document.querySelector('.carousel');

    const items = [...track.children];


    items.forEach(item => {
      const clone = item.cloneNode(true);
      track.appendChild(clone);
    });

    let scrollAmount = 0;
    function animateCarousel() {
      scrollAmount += 2; // velocidade
      if (scrollAmount >= track.scrollWidth / 2) {
        scrollAmount = 0; // reset quando chega no meio
      }
      track.style.transform = `translateX(${-scrollAmount}px)`;
      requestAnimationFrame(animateCarousel);
    }

    animateCarousel();
