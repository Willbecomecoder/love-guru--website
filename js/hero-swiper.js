/**
 * hero-swiper.js — Vanilla JS auto-playing hero carousel
 *
 * Features:
 *   - Auto-advances every 3.5 seconds
 *   - Pauses on mouse hover, resumes on mouse leave
 *   - Touch swipe support (threshold: 40px)
 *   - Keyboard arrow key navigation
 *   - Dot indicators with spring animation (CSS)
 *   - Prev / Next arrow buttons
 *   - Smooth CSS transform slide transition
 */

class HeroSwiper {
  /**
   * @param {HTMLElement} heroEl — the .hero container element
   */
  constructor(heroEl) {
    this.hero   = heroEl;
    this.track  = heroEl.querySelector('.slides-track');
    this.slides = heroEl.querySelectorAll('.slide');
    this.dots   = heroEl.querySelectorAll('.hero-dot');
    this.total  = this.slides.length;
    this.index  = 0;
    this.timer  = null;
    this.touchStartX = 0;
    this.INTERVAL = 3500; // ms between auto-advances
    this.SWIPE_THRESHOLD = 40; // px

    if (this.total < 2) return; // nothing to swipe if only 1 slide

    this._bindEvents();
    this._start();
    this._update(); // set initial dot state
  }

  /* ---- Navigate to slide n (0-indexed) ---- */
  go(n) {
    this.index = ((n % this.total) + this.total) % this.total;
    this.track.style.transform = `translateX(-${this.index * 100}%)`;
    this._update();
  }

  next() { this.go(this.index + 1); }
  prev() { this.go(this.index - 1); }

  /* ---- Auto-play ---- */
  _start() {
    this._stop();
    this.timer = setInterval(() => this.next(), this.INTERVAL);
  }

  _stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /* ---- Update dot indicators ---- */
  _update() {
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === this.index);
      dot.setAttribute('aria-current', i === this.index ? 'true' : 'false');
    });

    // Update aria-hidden on slides for accessibility
    this.slides.forEach((slide, i) => {
      slide.setAttribute('aria-hidden', i !== this.index ? 'true' : 'false');
    });
  }

  /* ---- Event binding ---- */
  _bindEvents() {
    // Pause/resume on hover
    this.hero.addEventListener('mouseenter', () => this._stop());
    this.hero.addEventListener('mouseleave', () => this._start());

    // Touch swipe
    this.hero.addEventListener('touchstart', e => {
      this.touchStartX = e.touches[0].clientX;
    }, { passive: true });

    this.hero.addEventListener('touchend', e => {
      const delta = e.changedTouches[0].clientX - this.touchStartX;
      if (Math.abs(delta) < this.SWIPE_THRESHOLD) return;
      delta < 0 ? this.next() : this.prev();
      // Restart autoplay after manual swipe
      this._start();
    }, { passive: true });

    // Dot clicks
    this.dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        this.go(i);
        this._start(); // restart timer after manual navigation
      });
    });

    // Arrow buttons
    const prevBtn = this.hero.querySelector('.hero-arrow.prev');
    const nextBtn = this.hero.querySelector('.hero-arrow.next');
    if (prevBtn) prevBtn.addEventListener('click', () => { this.prev(); this._start(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { this.next(); this._start(); });

    // Keyboard: only when hero is in viewport
    document.addEventListener('keydown', e => {
      const rect = this.hero.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;

      if (e.key === 'ArrowLeft')  { this.prev(); this._start(); }
      if (e.key === 'ArrowRight') { this.next(); this._start(); }
    });
  }
}

/* ---- Init on DOM ready ---- */
document.addEventListener('DOMContentLoaded', () => {
  const heroEl = document.querySelector('.hero');
  if (heroEl) {
    window._heroSwiper = new HeroSwiper(heroEl);
  }
});
