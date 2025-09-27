// UI Component Generators JavaScript
// Handles all interactive functionality for the 7 component generators

document.addEventListener('DOMContentLoaded', function () {
    initializeAllGenerators();
});

function initializeAllGenerators() {
    initializeButtonGenerator();
    initializeGridGenerator();
    initializeFormGenerator();
    initializeNavbarGenerator();
    initializeCardGenerator();
    initializeFooterGenerator();
    initializeSliderGenerator();
    initializeTabs();
}

// Button Generator
function initializeButtonGenerator() {
    const controls = {
        text: document.getElementById('btn-text'),
        style: document.getElementById('btn-style'),
        color: document.getElementById('btn-color'),
        size: document.getElementById('btn-size'),
        rounded: document.getElementById('btn-rounded')
    };

    const preview = document.getElementById('btn-preview');
    const htmlCode = document.getElementById('btn-html-code');
    const cssCode = document.getElementById('btn-css-code');

    function updateButtonPreview() {
        if (!preview || !controls.text) return;

        const text = controls.text.value || 'Click Me';
        const style = controls.style.value;
        const color = controls.color.value;
        const size = controls.size.value;
        const rounded = controls.rounded.checked;

        let className = `btn btn-${style === 'solid' ? color : style === 'outline' ? 'outline' : 'ghost'} btn-${size}`;
        if (rounded) className += ' btn-rounded';
        if (style === 'outline') className += ` btn-outline-${color}`;
        if (style === 'ghost') className += ` btn-ghost-${color}`;

        preview.innerHTML = `<button class="${className}">${text}</button>`;

        updateButtonCode(text, className, style, color, size, rounded);
    }

    function updateButtonCode(text, className, style, color, size, rounded) {
        const htmlString = `<button class="${className}">${text}</button>`;

        let cssString = generateButtonCSS(style, color, size, rounded);

        if (htmlCode) htmlCode.textContent = formatHTMLCode(htmlString);
        if (cssCode) cssCode.textContent = formatCSSCode(cssString);

        // Trigger syntax highlighting if Prism is available
        if (window.Prism) {
            window.Prism.highlightAll();
        }
    }

    function generateButtonCSS(style, color, size, rounded) {
        const colors = {
            primary: '#3b82f6',
            secondary: '#6b7280',
            success: '#10b981',
            danger: '#ef4444',
            warning: '#f59e0b'
        };

        const sizes = {
            small: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
            medium: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
            large: { padding: '1rem 2rem', fontSize: '1.125rem' }
        };

        let css = `.btn {
    display: inline-block;
    border: none;
    border-radius: ${rounded ? '50px' : '0.375rem'};
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: center;
    padding: ${sizes[size].padding};
    font-size: ${sizes[size].fontSize};
}`;

        if (style === 'solid') {
            css += `

.btn-${color} {
    background-color: ${colors[color]};
    color: white;
}

.btn-${color}:hover {
    background-color: ${adjustColor(colors[color], -20)};
    transform: translateY(-2px);
}`;
        } else if (style === 'outline') {
            css += `

.btn-outline-${color} {
    background-color: transparent;
    border: 2px solid ${colors[color]};
    color: ${colors[color]};
}

.btn-outline-${color}:hover {
    background-color: ${colors[color]};
    color: white;
}`;
        } else if (style === 'ghost') {
            css += `

.btn-ghost-${color} {
    background-color: transparent;
    border: none;
    color: ${colors[color]};
}

.btn-ghost-${color}:hover {
    background-color: ${colors[color]}20;
}`;
        }

        return css;
    }

    // Add event listeners
    Object.values(controls).forEach(control => {
        if (control) {
            control.addEventListener('input', updateButtonPreview);
            control.addEventListener('change', updateButtonPreview);
        }
    });

    // Initial update
    updateButtonPreview();
}

// Grid Generator
function initializeGridGenerator() {
    const controls = {
        columns: document.getElementById('grid-columns'),
        gap: document.getElementById('grid-gap'),
        items: document.getElementById('grid-items')
    };

    const valueDisplays = {
        columns: document.getElementById('grid-columns-value'),
        gap: document.getElementById('grid-gap-value'),
        items: document.getElementById('grid-items-value')
    };

    const preview = document.getElementById('grid-preview');
    const htmlCode = document.getElementById('grid-html-code');
    const cssCode = document.getElementById('grid-css-code');

    function updateGridPreview() {
        if (!preview || !controls.columns) return;

        const columns = parseInt(controls.columns.value);
        const gap = parseInt(controls.gap.value);
        const items = parseInt(controls.items.value);

        // Update value displays
        if (valueDisplays.columns) valueDisplays.columns.textContent = columns;
        if (valueDisplays.gap) valueDisplays.gap.textContent = gap + 'px';
        if (valueDisplays.items) valueDisplays.items.textContent = items;

        // Generate grid items
        let gridHTML = '<div class="grid-container">';
        for (let i = 1; i <= items; i++) {
            gridHTML += `<div class="grid-item">Item ${i}</div>`;
        }
        gridHTML += '</div>';

        preview.innerHTML = gridHTML;

        // Apply styles
        const gridContainer = preview.querySelector('.grid-container');
        if (gridContainer) {
            gridContainer.style.display = 'grid';
            gridContainer.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
            gridContainer.style.gap = gap + 'px';
        }

        updateGridCode(columns, gap, items);
    }

    function updateGridCode(columns, gap, items) {
        let htmlString = '<div class="grid-container">';
        for (let i = 1; i <= items; i++) {
            htmlString += `\n  <div class="grid-item">Item ${i}</div>`;
        }
        htmlString += '\n</div>';

        const cssString = `.grid-container {
    display: grid;
    grid-template-columns: repeat(${columns}, 1fr);
    gap: ${gap}px;
}

.grid-item {
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 0.375rem;
    padding: 1rem;
    text-align: center;
    color: #6b7280;
    font-weight: 500;
}`;

        if (htmlCode) htmlCode.textContent = formatHTMLCode(htmlString);
        if (cssCode) cssCode.textContent = formatCSSCode(cssString);

        if (window.Prism) {
            window.Prism.highlightAll();
        }
    }

    // Add event listeners
    Object.values(controls).forEach(control => {
        if (control) {
            control.addEventListener('input', updateGridPreview);
        }
    });

    // Initial update
    updateGridPreview();
}

// Form Generator
function initializeFormGenerator() {
    const controls = {
        name: document.getElementById('field-name'),
        email: document.getElementById('field-email'),
        phone: document.getElementById('field-phone'),
        message: document.getElementById('field-message'),
        style: document.getElementById('form-style')
    };

    const preview = document.getElementById('form-preview');
    const htmlCode = document.getElementById('form-html-code');
    const cssCode = document.getElementById('form-css-code');

    function updateFormPreview() {
        if (!preview) return;

        const style = controls.style ? controls.style.value : 'modern';
        const fields = {
            name: controls.name ? controls.name.checked : false,
            email: controls.email ? controls.email.checked : false,
            phone: controls.phone ? controls.phone.checked : false,
            message: controls.message ? controls.message.checked : false
        };

        let formHTML = `<form class="generated-form ${style}-form">`;

        if (fields.name) {
            formHTML += `
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" name="name" required>
                </div>`;
        }

        if (fields.email) {
            formHTML += `
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required>
                </div>`;
        }

        if (fields.phone) {
            formHTML += `
                <div class="form-group">
                    <label for="phone">Phone</label>
                    <input type="tel" id="phone" name="phone">
                </div>`;
        }

        if (fields.message) {
            formHTML += `
                <div class="form-group">
                    <label for="message">Message</label>
                    <textarea id="message" name="message" rows="4" required></textarea>
                </div>`;
        }

        formHTML += `
            <button type="submit" class="form-submit">Submit</button>
        </form>`;

        preview.innerHTML = formHTML;
        updateFormCode(formHTML, style, fields);
    }

    function updateFormCode(formHTML, style, fields) {
        const cssString = generateFormCSS(style);

        if (htmlCode) htmlCode.textContent = formatHTMLCode(formHTML);
        if (cssCode) cssCode.textContent = formatCSSCode(cssString);

        if (window.Prism) {
            window.Prism.highlightAll();
        }
    }

    function generateFormCSS(style) {
        let css = `.generated-form {
    max-width: 500px;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #111827;
}

.form-group input,
.form-group textarea {
    width: 100%;
    font-size: 1rem;
    transition: all 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
}

.form-submit {
    background-color: #3b82f6;
    color: white;
    border: none;
    padding: 0.75rem 2rem;
    border-radius: 0.375rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.form-submit:hover {
    background-color: #2563eb;
}`;

        if (style === 'modern') {
            css += `

.modern-form input,
.modern-form textarea {
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    padding: 1rem;
}

.modern-form input:focus,
.modern-form textarea:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    transform: scale(1.02);
}`;
        } else if (style === 'classic') {
            css += `

.classic-form input,
.classic-form textarea {
    border: 1px solid #e5e7eb;
    border-radius: 4px;
    padding: 0.75rem;
    background-color: #f8f9fa;
}

.classic-form input:focus,
.classic-form textarea:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}`;
        } else if (style === 'minimal') {
            css += `

.minimal-form input,
.minimal-form textarea {
    border: none;
    border-bottom: 2px solid #e5e7eb;
    border-radius: 0;
    background-color: transparent;
    padding: 0.5rem 0;
}

.minimal-form input:focus,
.minimal-form textarea:focus {
    border-bottom-color: #3b82f6;
    box-shadow: none;
}`;
        }

        return css;
    }

    // Add event listeners
    Object.values(controls).forEach(control => {
        if (control) {
            control.addEventListener('input', updateFormPreview);
            control.addEventListener('change', updateFormPreview);
        }
    });

    // Initial update
    updateFormPreview();
}

// Navbar Generator
function initializeNavbarGenerator() {
    const controls = {
        brand: document.getElementById('nav-brand'),
        theme: document.getElementById('nav-theme'),
        position: document.getElementById('nav-position')
    };

    const preview = document.getElementById('navbar-preview');
    const htmlCode = document.getElementById('navbar-html-code');
    const cssCode = document.getElementById('navbar-css-code');

    function updateNavbarPreview() {
        if (!preview || !controls.brand) return;

        const brand = controls.brand.value || 'Brand';
        const theme = controls.theme ? controls.theme.value : 'light';
        const position = controls.position ? controls.position.value : 'static';

        const navHTML = `
            <nav class="generated-navbar ${theme}-theme">
                <div class="navbar-container">
                    <div class="navbar-brand">${brand}</div>
                    <div class="navbar-toggle" id="navbar-toggle">&#9776;</div>
                    <div class="navbar-menu" id="navbar-menu">
                        <a href="#" class="navbar-link">Home</a>
                        <a href="#" class="navbar-link">About</a>
                        <a href="#" class="navbar-link">Services</a>
                        <a href="#" class="navbar-link">Portfolio</a>
                        <a href="#" class="navbar-link">Blog</a>
                        <a href="#" class="navbar-link">Contact</a>
                    </div>
                </div>
            </nav>
            <script>
                const toggleBtn = document.getElementById('navbar-toggle');
                const menu = document.getElementById('navbar-menu');
                if (toggleBtn) {
                    toggleBtn.addEventListener('click', () => {
                        menu.classList.toggle('active');
                        toggleBtn.classList.toggle('active');
                        toggleBtn.innerHTML = toggleBtn.classList.contains('active') ? '✖' : '&#9776;';
                    });
                }
            </script>`;

        preview.innerHTML = navHTML;
        updateNavbarCode(navHTML, theme, position);
    }

    function updateNavbarCode(navHTML, theme, position) {
        const cssString = generateNavbarCSS(theme, position);

        if (htmlCode) htmlCode.textContent = formatHTMLCode(navHTML);
        if (cssCode) cssCode.textContent = formatCSSCode(cssString);

        if (window.Prism) {
            window.Prism.highlightAll();
        }
    }

    function generateNavbarCSS(theme, position) {
        let css = `.generated-navbar {
    padding: 1rem 0;
    border-bottom: 1px solid #e5e7eb;
    transition: background 0.3s ease;
`;

        if (position === 'sticky') {
            css += `
    position: sticky;
    top: 0;
    z-index: 1000;`;
        } else if (position === 'fixed') {
            css += `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;`;
        }

        css += `
}

.navbar-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
}

.navbar-brand {
    font-size: 1.5rem;
    font-weight: 700;
}

.navbar-toggle {
    display: none;
    font-size: 1.8rem;
    cursor: pointer;
    transition: transform 0.3s ease;
}

.navbar-toggle.active {
    transform: rotate(90deg);
}

.navbar-menu {
    display: flex;
    gap: 2rem;
}

.navbar-link {
    position: relative;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
}

/* Hover underline animation */
.navbar-link::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    left: 0;
    bottom: -4px;
    background: currentColor;
    transition: width 0.3s ease;
}

.navbar-link:hover::after {
    width: 100%;
}

/* Mobile Responsive */
@media (max-width: 768px) {
    .navbar-toggle {
        display: block;
    }

    .navbar-menu {
        display: none;
        flex-direction: column;
        width: 100%;
        margin-top: 0.5rem;
        background: inherit;
        padding: 1rem 0;
        animation: slideDown 0.3s ease forwards;
    }

    .navbar-menu.active {
        display: flex;
    }

    .navbar-link {
        padding: 0.75rem 1rem;
        text-align: left;
        width: 100%;
    }
}

/* Slide down animation */
@keyframes slideDown {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
}`;

        if (theme === 'light') {
            css += `

.light-theme {
    background-color: white;
    color: #111827;
}

.light-theme .navbar-link {
    color: #111827;
}

.light-theme .navbar-link:hover {
    color: #3b82f6;
}`;
        } else if (theme === 'dark') {
            css += `

.dark-theme {
    background-color: #1f2937;
    color: white;
}

.dark-theme .navbar-link {
    color: white;
}

.dark-theme .navbar-link:hover {
    color: #3b82f6;
}`;
        } else if (theme === 'colored') {
            css += `

.colored-theme {
    background-color: #3b82f6;
    color: white;
}

.colored-theme .navbar-link {
    color: white;
}

.colored-theme .navbar-link:hover {
    color: rgba(255, 255, 255, 0.8);
}`;
        }

        return css;
    }

    // Add event listeners
    Object.values(controls).forEach(control => {
        if (control) {
            control.addEventListener('input', updateNavbarPreview);
            control.addEventListener('change', updateNavbarPreview);
        }
    });

    // Initial update
    updateNavbarPreview();
}




// Card Generator
function initializeCardGenerator() {
    const controls = {
        title: document.getElementById('card-title'),
        content: document.getElementById('card-content'),
        style: document.getElementById('card-style'),
        image: document.getElementById('card-image'),
        button: document.getElementById('card-button')
    };

    const preview = document.getElementById('card-preview');
    const htmlCode = document.getElementById('card-html-code');
    const cssCode = document.getElementById('card-css-code');

    function updateCardPreview() {
        if (!preview || !controls.title) return;

        const title = controls.title.value || 'Card Title';
        const content = controls.content ? controls.content.value || 'Card content goes here.' : 'Card content goes here.';
        const style = controls.style ? controls.style.value : 'basic';
        const includeImage = controls.image ? controls.image.checked : false;
        const includeButton = controls.button ? controls.button.checked : false;

        let cardHTML = `<div class="generated-card ${style}-card">`;

        if (includeImage) {
            cardHTML += `<div class="card-image">Image Placeholder</div>`;
        }

        cardHTML += `<div class="card-body">
                        <h3 class="card-title">${title}</h3>
                        <p class="card-text">${content}</p>`;

        if (includeButton) {
            cardHTML += `<button class="card-button">Learn More</button>`;
        }

        cardHTML += `</div></div>`;

        preview.innerHTML = cardHTML;
        updateCardCode(cardHTML, style, includeImage, includeButton);
    }

    function updateCardCode(cardHTML, style, includeImage, includeButton) {
        const cssString = generateCardCSS(style, includeImage, includeButton);

        if (htmlCode) htmlCode.textContent = formatHTMLCode(cardHTML);
        if (cssCode) cssCode.textContent = formatCSSCode(cssString);

        if (window.Prism) {
            window.Prism.highlightAll();
        }
    }

    function generateCardCSS(style, includeImage, includeButton) {
        let css = `.generated-card {
    max-width: 300px;
    border-radius: 0.375rem;
    overflow: hidden;
    transition: all 0.3s ease;
}`;

        if (includeImage) {
            css += `

.card-image {
    width: 100%;
    height: 150px;
    background-color: #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6b7280;
}`;
        }

        css += `

.card-body {
    padding: 1.5rem;
}

.card-title {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #111827;
}

.card-text {
    color: #6b7280;
    line-height: 1.6;
    margin-bottom: ${includeButton ? '1rem' : '0'};
}`;

        if (includeButton) {
            css += `

.card-button {
    background-color: #3b82f6;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 0.375rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
}

.card-button:hover {
    background-color: #2563eb;
}`;
        }

        if (style === 'basic') {
            css += `

.basic-card {
    background-color: white;
    border: 1px solid #e5e7eb;
}`;
        } else if (style === 'elevated') {
            css += `

.elevated-card {
    background-color: white;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.elevated-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}`;
        } else if (style === 'bordered') {
            css += `

.bordered-card {
    background-color: white;
    border: 2px solid #3b82f6;
}`;
        }

        return css;
    }

    // Add event listeners
    Object.values(controls).forEach(control => {
        if (control) {
            control.addEventListener('input', updateCardPreview);
            control.addEventListener('change', updateCardPreview);
        }
    });

    // Initial update
    updateCardPreview();
}

// Footer Generator
function initializeFooterGenerator() {
  const controls = {
    company: document.getElementById('footer-company'),
    year: document.getElementById('footer-year'),
    theme: document.getElementById('footer-theme'),
    links: document.getElementById('footer-links'),
    social: document.getElementById('footer-social')
  };

  const preview = document.getElementById('footer-preview');
  const htmlCode = document.getElementById('footer-html-code');
  const cssCode = document.getElementById('footer-css-code');

  function updateFooterPreview() {
    const company = controls.company?.value || "Your Company";
    const year = controls.year?.value || new Date().getFullYear();
    const theme = controls.theme?.value || "light";
    const includeLinks = controls.links?.checked || false;
    const includeSocial = controls.social?.checked || false;

    let footerHTML = `
<footer class="generated-footer ${theme}-theme">
  <div class="footer-container">
    <div class="footer-section footer-about">
      <h2>${company}</h2>
      <p>We craft modern, responsive web experiences with passion and creativity.</p>
    </div>`;

    if (includeLinks) {
      footerHTML += `
    <div class="footer-section footer-links">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>`;
    }

    if (includeSocial) {
      footerHTML += `
    <div class="footer-section footer-social">
      <h3>Follow Us</h3>
      <div class="social-icons">
        <a href="#"><i class="fab fa-facebook-f"></i></a>
        <a href="#"><i class="fab fa-twitter"></i></a>
        <a href="#"><i class="fab fa-instagram"></i></a>
        <a href="#"><i class="fab fa-linkedin-in"></i></a>
      </div>
    </div>`;
    }

    // Newsletter Section
    footerHTML += `
    <div class="footer-section footer-newsletter">
      <h3>Newsletter</h3>
      <p>Subscribe to get the latest updates and offers.</p>
      <form>
        <input type="email" placeholder="Enter your email" required>
        <button type="submit">Subscribe</button>
      </form>
    </div>`;

    footerHTML += `
  </div>
  <div class="footer-bottom">
    <p>&copy; ${year} ${company}. All rights reserved.</p>
  </div>
</footer>`;

    preview.innerHTML = footerHTML;
    updateFooterCode(footerHTML, theme);
  }

  function updateFooterCode(footerHTML, theme) {
    const css = `
.generated-footer {
  font-family: 'Segoe UI', sans-serif;
  padding: 3rem 1rem 1rem;
}

.footer-container {
  max-width: 1200px;
  margin: auto;
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.footer-section h2,
.footer-section h3 {
  margin-bottom: 1rem;
}

.footer-links ul {
  list-style: none;
  padding: 0;
}

.footer-links a {
  text-decoration: none;
  display: block;
  margin-bottom: 0.5rem;
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: #3b82f6;
}

.footer-social .social-icons {
  display: flex;
  gap: 1rem;
  font-size: 1.5rem;
}

.footer-social a {
  color: inherit;
  transition: color 0.3s ease;
}

.footer-social a:hover {
  color: #3b82f6;
}

.footer-newsletter form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.footer-newsletter input {
  flex: 1;
  padding: 0.6rem;
  border: none;
  border-radius: 5px;
}

.footer-newsletter button {
  padding: 0.6rem 1rem;
  border: none;
  background: #3b82f6;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.footer-newsletter button:hover {
  background: #2563eb;
}

.footer-bottom {
  margin-top: 2rem;
  text-align: center;
  font-size: 0.9rem;
  opacity: 0.8;
  border-top: 1px solid rgba(255,255,255,0.2);
  padding-top: 1rem;
}

/* Themes */
.generated-footer.light-theme {
  background: #f9fafb;
  color: #111827;
}

.generated-footer.dark-theme {
  background: #1f2937;
  color: #fff;
}

.generated-footer.colored-theme {
  background: #3b82f6;
  color: #fff;
}

@media (max-width: 600px) {
  .footer-container {
    text-align: center;
  }
  .footer-social .social-icons {
    justify-content: center;
  }
  .footer-newsletter form {
    flex-direction: column;
  }
}`.trim();

    if (htmlCode) htmlCode.textContent = footerHTML.trim();
    if (cssCode) cssCode.textContent = css;

    if (window.Prism) window.Prism.highlightAll();
  }

  Object.values(controls).forEach(c => {
    if (c) {
      c.addEventListener("input", updateFooterPreview);
      c.addEventListener("change", updateFooterPreview);
    }
  });

  updateFooterPreview();
}





// Slider Generator
function initializeSliderGenerator() {
    const controls = {
        slides: document.getElementById('slider-slides'),
        autoplay: document.getElementById('slider-autoplay'),
        indicators: document.getElementById('slider-indicators'),
        arrows: document.getElementById('slider-arrows')
    };

    const valueDisplay = document.getElementById('slider-slides-value');
    const preview = document.getElementById('slider-preview');
    const htmlCode = document.getElementById('slider-html-code');
    const cssCode = document.getElementById('slider-css-code');
    const jsCode = document.getElementById('slider-js-code');

    function updateSliderPreview() {
        if (!preview || !controls.slides) return;

        const slides = parseInt(controls.slides.value);
        const autoplay = controls.autoplay ? controls.autoplay.checked : false;
        const indicators = controls.indicators ? controls.indicators.checked : false;
        const arrows = controls.arrows ? controls.arrows.checked : false;

        if (valueDisplay) valueDisplay.textContent = slides;

        let sliderHTML = '<div class="generated-slider"><div class="slider-container">';

        for (let i = 1; i <= slides; i++) {
            const activeClass = i === 1 ? ' active' : '';
            sliderHTML += `<div class="slide${activeClass}"><div class="slide-content">Slide ${i}</div></div>`;
        }

        sliderHTML += '</div>';

        if (arrows) {
            sliderHTML += '<button class="slider-btn prev-btn">&#8249;</button>';
            sliderHTML += '<button class="slider-btn next-btn">&#8250;</button>';
        }

        if (indicators) {
            sliderHTML += '<div class="slider-indicators">';
            for (let i = 1; i <= slides; i++) {
                const activeClass = i === 1 ? ' active' : '';
                sliderHTML += `<span class="indicator${activeClass}"></span>`;
            }
            sliderHTML += '</div>';
        }

        sliderHTML += '</div>';

        preview.innerHTML = sliderHTML;

        // Initialize slider functionality
        initializeSliderFunctionality(preview.querySelector('.generated-slider'), autoplay);

        updateSliderCode(slides, autoplay, indicators, arrows);
    }

    function initializeSliderFunctionality(slider, autoplay) {
        if (!slider) return;

        const slides = slider.querySelectorAll('.slide');
        const prevBtn = slider.querySelector('.prev-btn');
        const nextBtn = slider.querySelector('.next-btn');
        const indicators = slider.querySelectorAll('.indicator');

        let currentSlide = 0;
        let autoplayInterval;

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                if (i === index) {
                    setTimeout(() => {
                        slide.classList.add('active');
                    }, 50);
                }
            });

            indicators.forEach((indicator, i) => {
                indicator.classList.toggle('active', i === index);
            });

            currentSlide = index;
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }

        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => showSlide(index));
        });

        if (autoplay) {
            autoplayInterval = setInterval(nextSlide, 5000);

            slider.addEventListener('mouseenter', () => {
                if (autoplayInterval) clearInterval(autoplayInterval);
            });

            slider.addEventListener('mouseleave', () => {
                autoplayInterval = setInterval(nextSlide, 5000);
            });
        }
    }

    function updateSliderCode(slides, autoplay, indicators, arrows) {
        const htmlString = generateSliderHTML(slides, indicators, arrows);
        const cssString = generateSliderCSS(indicators, arrows);
        const jsString = generateSliderJS(slides, autoplay, indicators, arrows);

        if (htmlCode) htmlCode.textContent = formatHTMLCode(htmlString);
        if (cssCode) cssCode.textContent = formatCSSCode(cssString);
        if (jsCode) jsCode.textContent = jsString;

        if (window.Prism) {
            window.Prism.highlightAll();
        }
    }

    function generateSliderHTML(slides, indicators, arrows) {
        let html = '<div class="generated-slider">\n  <div class="slider-container">';

        for (let i = 1; i <= slides; i++) {
            const activeClass = i === 1 ? ' active' : '';
            html += `\n    <div class="slide${activeClass}">\n      <div class="slide-content">Slide ${i}</div>\n    </div>`;
        }

        html += '\n  </div>';

        if (arrows) {
            html += '\n  <button class="slider-btn prev-btn">&#8249;</button>';
            html += '\n  <button class="slider-btn next-btn">&#8250;</button>';
        }

        if (indicators) {
            html += '\n  <div class="slider-indicators">';
            for (let i = 1; i <= slides; i++) {
                const activeClass = i === 1 ? ' active' : '';
                html += `\n    <span class="indicator${activeClass}"></span>`;
            }
            html += '\n  </div>';
        }

        html += '\n</div>';

        return html;
    }

    function generateSliderCSS(indicators, arrows) {
        let css = `.generated-slider {
    position: relative;
    width: 100%;
    height: 60vh;   /* 👈 height short ki gayi */
    max-height: 500px;
    overflow: hidden;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.slider-container {
    position: relative;
    width: 100%;
    height: 100%;
}

.slide {
    position: absolute;
    top: 0;
    left: 100%;
    width: 100%;
    height: 100%;
    opacity: 0;
    transform: scale(1.05);
    transition: all 1s ease-in-out;
    background-size: cover;
    background-position: center;
}

.slide.active {
    left: 0;
    opacity: 1;
    transform: scale(1);
    z-index: 1;
}

.slide:nth-child(1) { background-image: url('https://picsum.photos/id/1015/1920/1080'); }
.slide:nth-child(2) { background-image: url('https://picsum.photos/id/1016/1920/1080'); }
.slide:nth-child(3) { background-image: url('https://picsum.photos/id/1018/1920/1080'); }
.slide:nth-child(4) { background-image: url('https://picsum.photos/id/1020/1920/1080'); }
.slide:nth-child(5) { background-image: url('https://picsum.photos/id/1021/1920/1080'); }

.slide-content {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 3rem;
    font-weight: bold;
    text-align: center;
    text-shadow: 2px 2px 10px rgba(0,0,0,0.7);
    background: rgba(0,0,0,0.3);
}`;

        if (arrows) {
            css += `

.slider-btn {
position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: none;   
    border: none;      
    font-size: 3rem;    
    color: white;      
    cursor: pointer;
    z-index: 10;
}

.slider-btn:hover {
    color: #ddd;  
    transform: translateY(-50%) scale(1.2);
     transition: .3s;
}

.prev-btn { left: 20px; }
.next-btn { right: 20px; }`;

        }

        if (indicators) {
            css += `

.slider-indicators {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 1rem;
    z-index: 10;
}

.indicator {
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    cursor: pointer;
    transition: transform 0.3s ease, background 0.3s ease;
}

.indicator:hover { transform: scale(1.3); }

.indicator.active {
    background: white;
    transform: scale(1.4);
    box-shadow: 0 0 10px rgba(255,255,255,0.9);
}`;
        }

        return css;
    }

    function generateSliderJS(slides, autoplay, indicators, arrows) {
        return `// Slider functionality
const slider = document.querySelector('.generated-slider');
const slides = slider.querySelectorAll('.slide');${arrows ? '\nconst prevBtn = slider.querySelector(\'.prev-btn\');\nconst nextBtn = slider.querySelector(\'.next-btn\');' : ''}${indicators ? '\nconst indicators = slider.querySelectorAll(\'.indicator\');' : ''}

let currentSlide = 0;${autoplay ? '\nlet autoplayInterval;' : ''}

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            setTimeout(() => {
                slide.classList.add('active');
            }, 50);
        }
    });${indicators ? '\n\n    indicators.forEach((indicator, i) => {\n        indicator.classList.toggle(\'active\', i === index);\n    });' : ''}

    currentSlide = index;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}
${arrows ? '\nnextBtn.addEventListener(\'click\', nextSlide);\nprevBtn.addEventListener(\'click\', prevSlide);' : ''}${indicators ? '\n\nindicators.forEach((indicator, index) => {\n    indicator.addEventListener(\'click\', () => showSlide(index));\n});' : ''}${autoplay ? '\n\n// Autoplay functionality\nautoplayInterval = setInterval(nextSlide, 5000);\n\nslider.addEventListener(\'mouseenter\', () => {\n    if (autoplayInterval) clearInterval(autoplayInterval);\n});\n\nslider.addEventListener(\'mouseleave\', () => {\n    autoplayInterval = setInterval(nextSlide, 5000);\n});' : ''}`;
    }

    // Add event listeners
    Object.values(controls).forEach(control => {
        if (control) {
            control.addEventListener('input', updateSliderPreview);
            control.addEventListener('change', updateSliderPreview);
        }
    });

    // Initial update
    updateSliderPreview();
}

// Utility Functions
function adjustColor(color, amount) {
    const usePound = color[0] === '#';
    color = color.slice(usePound ? 1 : 0);

    const num = parseInt(color, 16);
    let r = (num >> 16) + amount;
    let g = ((num >> 8) & 0x00FF) + amount;
    let b = (num & 0x0000FF) + amount;

    r = r > 255 ? 255 : r < 0 ? 0 : r;
    g = g > 255 ? 255 : g < 0 ? 0 : g;
    b = b > 255 ? 255 : b < 0 ? 0 : b;

    return (usePound ? '#' : '') + (r << 16 | g << 8 | b).toString(16).padStart(6, '0');
}

// Initialize tabs functionality
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');

    tabButtons.forEach(button => {
        button.addEventListener('click', function () {
            const targetTab = this.getAttribute('data-tab');
            const tabContainer = this.closest('.code-section');

            tabContainer.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            tabContainer.querySelectorAll('.code-tab').forEach(tab => tab.classList.remove('active'));

            this.classList.add('active');
            const targetElement = document.getElementById(targetTab);
            if (targetElement) {
                targetElement.classList.add('active');
            }
        });
    });
}
