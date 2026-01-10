// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });function goTo(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Reveal animation
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

reveals.forEach(r => observer.observe(r));

// Animated counters
const counters = document.querySelectorAll('[data-count]');
let started = false;

window.addEventListener('scroll', () => {
    const statsSection = document.getElementById('stats');
    const trigger = statsSection.getBoundingClientRect().top;

    if (!started && trigger < window.innerHeight) {
        counters.forEach(counter => {
            let count = 0;
            const target = +counter.dataset.count;
            const step = target / 60;

            const interval = setInterval(() => {
                count += step;
                if (count >= target) {
                    counter.textContent = target;
                    clearInterval(interval);
                } else {
                    counter.textContent = Math.floor(count);
                }
            }, 30);
        });
        started = true;
    }
});

// Active nav
const sections = document.querySelectorAll('.section');
const links = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
        if (scrollY >= sec.offsetTop - 150) {
            current = sec.id;
        }
    });

    links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

});
