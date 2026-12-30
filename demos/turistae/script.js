// DOM Elements
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const leadForm = document.getElementById('leadForm');

// Scroll Handler
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        mobileToggle.setAttribute('aria-expanded', mobileMenu.classList.contains('active'));

        // Toggle Icon
        const menuIcon = mobileToggle.querySelector('.icon-menu');
        const closeIcon = mobileToggle.querySelector('.icon-close');

        if (mobileMenu.classList.contains('active')) {
            menuIcon.style.display = 'none';
            closeIcon.style.display = 'block';
        } else {
            menuIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        }
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            const menuIcon = mobileToggle.querySelector('.icon-menu');
            const closeIcon = mobileToggle.querySelector('.icon-close');
            menuIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        });
    });

    // Close mobile menu on resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            mobileMenu.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            const menuIcon = mobileToggle.querySelector('.icon-menu');
            const closeIcon = mobileToggle.querySelector('.icon-close');
            if (menuIcon && closeIcon) {
                menuIcon.style.display = 'block';
                closeIcon.style.display = 'none';
            }
        }
    });
}

// Data de exemplo sempre no futuro
const emDias = (dias) => {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
document.getElementById('date-start').value = emDias(60);
document.getElementById('date-end').value = emDias(70);

// Form Submission (WhatsApp)
if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const origin = document.getElementById('origin').value;
        const dest = document.getElementById('dest').value;
        const dateStart = document.getElementById('date-start').value;
        const dateEnd = document.getElementById('date-end').value;
        const flexibility = document.getElementById('flexibility').value;
        const baggage = document.getElementById('baggage').value;

        // Function to format date from YYYY-MM-DD to DD/MM/YYYY
        const formatDate = (dateString) => {
            if (!dateString) return '';
            const [year, month, day] = dateString.split('-');
            return `${day}/${month}/${year}`;
        };

        let message = `Olá! Vim através do site da Turistaê. ✈️\n\n`;
        message += `Me chamo *${name}*.\n`;
        message += `WhatsApp: ${phone}\n\n`;
        message += `*Sobre a Viagem:*\n`;
        message += `🌍 De: *${origin}* para *${dest}*\n`;
        message += `📅 Ida: ${formatDate(dateStart)}`;
        
        if (dateEnd) {
            message += ` | Volta: ${formatDate(dateEnd)}`;
        }
        
        message += `\n🔄 Flexibilidade: ${flexibility}\n`;
        message += `🧳 Bagagem Despachada: ${baggage}`;

        const whatsappUrl = `https://wa.me/550000000000?text=${encodeURIComponent(message)}`;

        window.open(whatsappUrl, '_blank');
    });
}


