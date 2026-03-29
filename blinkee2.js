window.addEventListener('scroll', function() {
  var header = document.querySelector('header');

  if (window.scrollY > 50) {
    header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
    header.style.backgroundColor = '#0a1628';
  } else {
    header.style.boxShadow = 'none';
  }
});

var current = 0;
    var total = 2;

    function goToSlide(n) {
        current = n;
        document.getElementById('slider').style.transform = 'translateX(-' + (current * 100) + '%)';
    }

    function startAutoPlay() {
        setInterval(function() {
            var next = current + 1;
            if (next >= total) { next = 0; }
            goToSlide(next);
        }, 3000);
    }

    startAutoPlay();