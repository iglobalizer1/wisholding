// --- Main Interaction & Shared UI Injector ---
document.addEventListener("DOMContentLoaded", function() {
    injectGlobalHeader();
    injectGlobalFooter();
    initScrollInteractions();
    initScrollReveal();
    initPagePreloader();
    highlightActiveLink();
});

// --- Dynamic Header Injection ---
function injectGlobalHeader() {
    const header = document.createElement("header");
    header.className = "site-header";
    header.id = "global-header";

    const pathPrefix = window.location.pathname.includes("/") ? "" : ""; 
    const currentFile = window.location.pathname.split("/").pop() || "index.html";

    header.innerHTML = `
        <div class="scroll-progress" id="scroll-progress-bar"></div>
        <div class="container nav-container">
            <a href="index.html" class="brand-logo">
                <i class="fas fa-anchor text-gold"></i> WISH<span>HOLDINGS</span>
            </a>
            
            <nav class="nav-menu" id="nav-menu-container">
                <a href="index.html" class="nav-link ${currentFile === 'index.html' ? 'active' : ''}">Home</a>
                <a href="about.html" class="nav-link ${currentFile === 'about.html' ? 'active' : ''}">About</a>
                
                <div class="nav-item-dropdown">
                    <a href="divisions.html" class="nav-link ${currentFile === 'divisions.html' || currentFile === 'manufacturing.html' ? 'active' : ''}">Divisions <i class="fas fa-chevron-down" style="font-size:0.75rem;"></i></a>
                    <ul class="dropdown-menu">
                        <li><a href="divisions.html#seafood">Seafood Division</a></li>
                        <li><a href="divisions.html#infrastructure">Wish Harbour Projects</a></li>
                        <li><a href="divisions.html#energy">Renewable Energy</a></li>
                        <li><a href="manufacturing.html">Manufacturing & QA</a></li>
                    </ul>
                </div>
                
                <a href="products.html" class="nav-link ${currentFile === 'products.html' ? 'active' : ''}">Products</a>
                <a href="sustainability.html" class="nav-link ${currentFile === 'sustainability.html' ? 'active' : ''}">Sustainability</a>
                <a href="markets.html" class="nav-link ${currentFile === 'markets.html' ? 'active' : ''}">Markets</a>
                
                <div class="nav-item-dropdown">
                    <a href="investors.html" class="nav-link ${currentFile === 'investors.html' || currentFile === 'careers.html' ? 'active' : ''}">Investors <i class="fas fa-chevron-down" style="font-size:0.75rem;"></i></a>
                    <ul class="dropdown-menu">
                        <li><a href="investors.html">Financial Reports</a></li>
                        <li><a href="careers.html">Careers & Hiring</a></li>
                    </ul>
                </div>
                
                <a href="portal.html" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.75rem; white-space: nowrap;">B2B Portal</a>
                <a href="contact.html" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.75rem; white-space: nowrap;">Contact</a>
            </nav>
            
            <div class="nav-toggle" id="nav-menu-toggle">
                <i class="fas fa-bars"></i>
            </div>
        </div>
    `;

    document.body.prepend(header);

    // Mobile nav toggle
    const toggle = document.getElementById("nav-menu-toggle");
    const navMenu = document.getElementById("nav-menu-container");
    if (toggle && navMenu) {
        toggle.addEventListener("click", (e) => {
            e.stopPropagation();
            navMenu.classList.toggle("active");
            toggle.innerHTML = navMenu.classList.contains("active") ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }

    // Touch-friendly Dropdowns on Mobile
    const dropdowns = document.querySelectorAll(".nav-item-dropdown");
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector(".nav-link");
        if (link) {
            link.addEventListener("click", (e) => {
                if (window.innerWidth <= 1200) {
                    e.preventDefault(); // Stop instant navigation on dropdown parent link
                    e.stopPropagation();
                    
                    // Close other dropdowns
                    dropdowns.forEach(d => {
                        if (d !== dropdown) d.classList.remove("active");
                    });
                    
                    dropdown.classList.toggle("active");
                }
            });
        }
    });

    // Close mobile menu/dropdowns when tapping outside
    document.addEventListener("click", () => {
        if (window.innerWidth <= 1200 && navMenu && navMenu.classList.contains("active")) {
            navMenu.classList.remove("active");
            if (toggle) toggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
        dropdowns.forEach(d => d.classList.remove("active"));
    });

    // Scroll header background transition
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// --- Dynamic Footer Injection ---
function injectGlobalFooter() {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    
    const settings = window.WishDB ? window.WishDB.getSettings() : {
        email: "trade@wishholdings.co",
        phone: "+960 333 4455",
        address: "Maldives"
    };

    footer.innerHTML = `
        <div class="container">
            <div class="footer-grid">
                <div>
                    <div class="brand-logo footer-logo">
                        <i class="fas fa-anchor text-gold"></i> WISH<span>HOLDINGS</span>
                    </div>
                    <p class="footer-text">
                        A premium international holding company coordinating sustainable oceanic trade, industrial seafood processing, green energy infrastructure, and marine logistics.
                    </p>
                    <div class="footer-socials">
                        <a href="https://linkedin.com" target="_blank" class="social-icon"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://facebook.com" target="_blank" class="social-icon"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://twitter.com" target="_blank" class="social-icon"><i class="fab fa-twitter"></i></a>
                        <a href="https://instagram.com" target="_blank" class="social-icon"><i class="fab fa-instagram"></i></a>
                        <a href="https://youtube.com" target="_blank" class="social-icon"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
                
                <div>
                    <h4 class="footer-title">Corporate Divisions</h4>
                    <ul class="footer-links">
                        <li><a href="divisions.html#seafood">Seafood Operations</a></li>
                        <li><a href="divisions.html#infrastructure">Wish Harbour Projects</a></li>
                        <li><a href="divisions.html#energy">Renewable Systems</a></li>
                        <li><a href="manufacturing.html">Quality Assurance & Labs</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="footer-title">Partners & Investors</h4>
                    <ul class="footer-links">
                        <li><a href="portal.html">Distributor Hub</a></li>
                        <li><a href="investors.html">Audits & Reports</a></li>
                        <li><a href="careers.html">Corporate Careers</a></li>
                        <li><a href="admin.html">Corporate CMS</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="footer-title">Global Headquarters</h4>
                    <ul class="footer-links" style="color: var(--color-muted); font-size: 0.9rem;">
                        <li style="margin-bottom: var(--spacing-sm);">
                            <i class="fas fa-map-marker-alt text-gold" style="margin-right: 8px;"></i>
                            ${settings.address}
                        </li>
                        <li style="margin-bottom: var(--spacing-xs);">
                            <i class="fas fa-phone-alt text-gold" style="margin-right: 8px;"></i>
                            ${settings.phone}
                        </li>
                        <li>
                            <i class="fas fa-envelope text-gold" style="margin-right: 8px;"></i>
                            ${settings.email}
                        </li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <div>
                    &copy; ${new Date().getFullYear()} Wish Holdings Ltd. All Rights Reserved. Sourced Sustainably from the Maldives.
                </div>
                <div style="display: flex; gap: var(--spacing-md);">
                    <a href="#" style="color: var(--color-muted);">Privacy Policy</a>
                    <a href="#" style="color: var(--color-muted);">Terms & Conditions</a>
                    <a href="#" style="color: var(--color-muted);">Compliance Reports</a>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(footer);
}

// --- Scroll Indicator & Sticky Functions ---
function initScrollInteractions() {
    const progressBar = document.getElementById("scroll-progress-bar");
    window.addEventListener("scroll", () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0 && progressBar) {
            const scrollPercent = (window.scrollY / docHeight) * 100;
            progressBar.style.width = scrollPercent + "%";
        }
    });
}

// --- Dynamic Intersection Observer Scroll Reveal ---
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal:not(.active)");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Stop observing once animation triggers to maintain performance
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
}

// Expose globally for dynamic components
window.initScrollReveal = initScrollReveal;

// --- Preloader System ---
function initPagePreloader() {
    if (document.readyState === "complete") {
        return; // Page is already fully loaded
    }

    const preloader = document.createElement("div");
    preloader.id = "preloader";
    preloader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: var(--color-primary);
        z-index: 99999;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        transition: opacity var(--transition-normal), visibility var(--transition-normal);
    `;
    preloader.innerHTML = `
        <div style="width: 50px; height: 50px; border: 3px solid rgba(212, 175, 55, 0.1); border-top-color: var(--color-accent); border-radius: 50%; animation: spin 1s infinite linear;"></div>
        <div style="margin-top: 20px; font-family: var(--font-heading); letter-spacing: 2px; font-size: 0.8rem; text-transform: uppercase; color: var(--color-accent);">WISH HOLDINGS</div>
        <style>
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        </style>
    `;
    document.body.appendChild(preloader);

    const fadeOut = () => {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        setTimeout(() => preloader.remove(), 400);
    };

    window.addEventListener("load", fadeOut);

    // Fallback if load takes too long (reduced for responsiveness)
    setTimeout(fadeOut, 600);
}

// --- Highlight Current Active Navigation Link ---
function highlightActiveLink() {
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const links = document.querySelectorAll(".nav-link");
    links.forEach(link => {
        const href = link.getAttribute("href");
        if (href === currentFile) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

// --- FontAwesome Icon Loader helper ---
(function() {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    document.head.appendChild(link);
})();
