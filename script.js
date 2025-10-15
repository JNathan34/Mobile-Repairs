// Site is permanently on dark mode

// Mobile menu management
let isMobileMenuOpen = false;

function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.querySelector('.mobile-menu-btn i');
    
    if (mobileNav) {
        mobileNav.classList.toggle('show', isMobileMenuOpen);
    }
    
    if (menuIcon) {
        menuIcon.setAttribute('data-lucide', isMobileMenuOpen ? 'x' : 'menu');
        lucide.createIcons();
    }
    
    console.log('Mobile menu toggled:', isMobileMenuOpen ? 'open' : 'closed');
}

function closeMobileMenu() {
    isMobileMenuOpen = false;
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.querySelector('.mobile-menu-btn i');
    
    if (mobileNav) {
        mobileNav.classList.remove('show');
    }
    
    if (menuIcon) {
        menuIcon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    }
}

// Smooth scrolling
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        console.log('Scrolled to section:', sectionId);
    }
}

// Contact form handling
async function handleSubmit(event) {
    event.preventDefault();
    console.log('Contact form submitted');
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Simulate form submission
    showLoadingState();
    
    try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        console.log('Form data:', data);
        
        // Show success message
        showToast();
        
        // Reset form
        form.reset();
        
    } catch (error) {
        console.error('Form submission error:', error);
        showErrorToast();
    } finally {
        hideLoadingState();
    }
}

function showLoadingState() {
    const submitBtn = document.querySelector('[data-testid="button-submit-contact"]');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <div style="width: 1rem; height: 1rem; border: 2px solid transparent; border-top: 2px solid currentColor; border-radius: 50%; animation: spin 1s linear infinite; margin-right: 0.5rem;"></div>
            <span>Sending...</span>
        `;
    }
}

function hideLoadingState() {
    const submitBtn = document.querySelector('[data-testid="button-submit-contact"]');
    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
            <i data-lucide="send"></i>
            <span>Send Message</span>
        `;
        lucide.createIcons();
    }
}

function showToast() {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.classList.remove('hidden');
        toast.classList.add('show');
        
        // Hide toast after 5 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 300);
        }, 5000);
    }
}

function showErrorToast() {
    const toast = document.getElementById('toast');
    if (toast) {
        // Update toast content for error
        const toastTitle = toast.querySelector('.toast-title');
        const toastDescription = toast.querySelector('.toast-description');
        const toastIcon = toast.querySelector('.toast-content i');
        
        if (toastTitle) toastTitle.textContent = 'Error Sending Message';
        if (toastDescription) toastDescription.textContent = 'There was an error sending your message. Please try again or email directly at jncustomcomputing@gmail.com';
        if (toastIcon) {
            toastIcon.setAttribute('data-lucide', 'alert-circle');
            toastIcon.style.color = '#ef4444';
            lucide.createIcons();
        }
        
        toast.classList.remove('hidden');
        toast.classList.add('show');
        
        // Hide toast after 7 seconds for error
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.classList.add('hidden');
                // Reset toast content
                if (toastTitle) toastTitle.textContent = 'Message Sent Successfully!';
                if (toastDescription) toastDescription.textContent = 'Thank you for your inquiry. Jacob will get back to you within 24 hours.';
                if (toastIcon) {
                    toastIcon.setAttribute('data-lucide', 'check-circle');
                    toastIcon.style.color = '#22c55e';
                    lucide.createIcons();
                }
            }, 300);
        }, 7000);
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Set dark mode by default
    document.body.classList.add('dark');
    
    // Update current year in footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Add header background on scroll
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
            } else {
                header.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
            }
        });
    }
    
    console.log('Website initialized successfully');
});

// Add spinning animation for loading state
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);