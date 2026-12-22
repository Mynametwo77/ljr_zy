// 滚动淡入：IntersectionObserver 监听 .reveal，进入视口加 .show
(function () {
    var revealEls = document.querySelectorAll('.reveal');
  
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      });
  
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('show');
      });
    }
  })();
  
  // 数据统计数字滚动动画
  (function () {
    var statsSection = document.getElementById('stats');
    if (!statsSection) return;
  
    var nums = statsSection.querySelectorAll('.stat-num');
    var animated = false;
  
    function animateNumber(el) {
      var target = parseInt(el.getAttribute('data-target'), 10) || 0;
      var duration = 1600;
      var startTime = null;
  
      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toString();
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toString();
        }
      }
      requestAnimationFrame(step);
    }
  
    function runOnce() {
      if (animated) return;
      animated = true;
      nums.forEach(function (el) {
        animateNumber(el);
      });
    }
  
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runOnce();
            observer.disconnect();
          }
        });
      }, { threshold: 0.3 });
  
      observer.observe(statsSection);
    } else {
      runOnce();
    }
  })();
  
  // 返回顶部按钮
  (function () {
    var toTop = document.getElementById('toTop');
    if (!toTop) return;
  
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 400);
    });
  
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();