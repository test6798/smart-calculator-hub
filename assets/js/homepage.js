// assets/js/homepage.js - Homepage specific functionality
class Homepage {
    constructor() {
        this.init();
    }

    async init() {
        await window.siteConfig.loadConfig();
        this.renderCategories();
        this.renderFeaturedCalculators();
        this.setupCategoryClicks();
        this.setupCalculatorClicks();
    }

    renderCategories() {
        const container = document.getElementById('categories-grid');
        if (!container) return;

        const categories = window.siteConfig.getActiveCategories();
        
        container.innerHTML = categories.map(category => `
            <div class="category-card" data-category="${category.id}">
                <div class="category-icon">${category.icon}</div>
                <h3>${category.name}</h3>
                <p>${category.description}</p>
                <span class="calculator-count">${category.calculatorCount > 0 ? `${category.calculatorCount} Calculators` : 'Coming Soon'}</span>
            </div>
        `).join('');

        // Add animation delays
        container.querySelectorAll('.category-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }

    renderFeaturedCalculators() {
        const container = document.getElementById('featured-grid');
        if (!container) return;

        const calculators = window.siteConfig.getFeaturedCalculators();
        
        container.innerHTML = calculators.map(calculator => `
            <div class="calculator-card" data-calculator="${calculator.id}">
                <div class="calculator-header">
                    <div class="calculator-icon">${calculator.icon}</div>
                    <h4>${calculator.name}</h4>
                </div>
                <p>${calculator.shortDescription}</p>
                <span class="badge badge-${calculator.difficulty === 'easy' ? 'success' : 'warning'}">${calculator.difficulty}</span>
            </div>
        `).join('');

        // Add animation delays
        container.querySelectorAll('.calculator-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }

    setupCategoryClicks() {
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const categoryId = card.dataset.category;
                const category = window.siteConfig.getCategory(categoryId);
                
                if (category && category.calculatorCount > 0) {
                    SharedFunctionality.navigateTo(category.url);
                } else {
                    SharedFunctionality.showNotification('This category is coming soon!', 'info');
                }
            });
        });
    }

    setupCalculatorClicks() {
        document.querySelectorAll('.calculator-card').forEach(card => {
            card.addEventListener('click', () => {
                const calculatorId = card.dataset.calculator;
                const calculator = window.siteConfig.getCalculator(calculatorId);
                
                if (calculator) {
                    SharedFunctionality.navigateTo(calculator.url);
                }
            });
        });
    }
}

// Initialize homepage when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Homepage();
});

/* 
Calculator Template HTML File 
Save as: templates/calculator-template.html
*/

const CALCULATOR_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{CALCULATOR_TITLE}} | Smart Calculator Hub</title>
    <meta name="description" content="{{CALCULATOR_DESCRIPTION}}">
    <meta name="keywords" content="{{CALCULATOR_KEYWORDS}}">
    
    <!-- Open Graph -->
    <meta property="og:title" content="{{CALCULATOR_TITLE}} | Smart Calculator Hub">
    <meta property="og:description" content="{{CALCULATOR_DESCRIPTION}}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://smartcalculatorhub.com{{CALCULATOR_URL}}">
    
    <!-- CSS -->
    <link rel="stylesheet" href="/assets/css/shared.css">
    <link rel="stylesheet" href="/assets/css/components.css">
    
    <!-- Calculator specific styles -->
    <style>
        body {
            padding-top: var(--navbar-height);
        }

        .calculator-header {
            background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
            color: white;
            padding: 3rem 0;
            text-align: center;
        }

        .calculator-header h1 {
            font-size: clamp(2rem, 4vw, 3rem);
            font-weight: 700;
            margin-bottom: var(--space-md);
            animation: fadeInUp 1s ease-out;
        }

        .calculator-header p {
            font-size: var(--font-size-lg);
            opacity: 0.9;
            max-width: 600px;
            margin: 0 auto var(--space-lg);
            animation: fadeInUp 1s ease-out 0.2s both;
        }

        .calculator-tags {
            display: flex;
            justify-content: center;
            gap: var(--space-md);
            flex-wrap: wrap;
            animation: fadeInUp 1s ease-out 0.4s both;
        }

        .main-content {
            max-width: var(--container-max-width);
            margin: 0 auto;
            padding: var(--space-2xl);
            display: grid;
            grid-template-columns: 1fr var(--sidebar-width);
            gap: var(--space-2xl);
        }

        .calculator-content {
            display: flex;
            flex-direction: column;
            gap: var(--space-2xl);
        }

        .calculator-tool {
            background: var(--surface);
            border-radius: var(--border-radius);
            padding: var(--space-xl);
            box-shadow: var(--shadow);
            border: 1px solid rgba(107, 115, 255, 0.1);
        }

        .tool-header {
            display: flex;
            align-items: center;
            gap: var(--space-md);
            margin-bottom: var(--space-lg);
            padding-bottom: var(--space-md);
            border-bottom: 1px solid rgba(107, 115, 255, 0.1);
        }

        .tool-icon {
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            border-radius: var(--border-radius);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: var(--font-size-xl);
            color: white;
        }

        .tool-header h2 {
            font-size: var(--font-size-xl);
            font-weight: 600;
            color: var(--text);
            margin: 0;
        }

        .results-container {
            background: linear-gradient(135deg, var(--earth-cool), var(--secondary));
            color: white;
            padding: var(--space-lg);
            border-radius: var(--border-radius-sm);
            margin-top: var(--space-lg);
            opacity: 0;
            transform: translateY(20px);
            transition: var(--transition);
        }

        .results-container.show {
            opacity: 1;
            transform: translateY(0);
        }

        .result-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: var(--space-sm) 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        }

        .result-item:last-child {
            border-bottom: none;
            font-size: var(--font-size-xl);
            font-weight: 600;
        }

        .content-section {
            background: var(--surface);
            border-radius: var(--border-radius);
            padding: var(--space-xl);
            box-shadow: var(--shadow);
            border-left: 4px solid var(--primary);
        }

        .content-section h2 {
            font-size: var(--font-size-2xl);
            font-weight: 600;
            color: var(--text);
            margin-bottom: var(--space-md);
            display: flex;
            align-items: center;
            gap: var(--space-md);
        }

        .section-icon {
            width: 35px;
            height: 35px;
            background: var(--primary-light);
            border-radius: var(--border-radius-sm);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: var(--font-size-lg);
            color: white;
        }

        .content-list {
            list-style: none;
            margin: var(--space-lg) 0;
        }

        .content-list li {
            padding: var(--space-md) 0;
            padding-left: var(--space-lg);
            position: relative;
            color: var(--text-light);
            line-height: 1.6;
        }

        .content-list li::before {
            content: '✓';
            position: absolute;
            left: 0;
            color: var(--earth-cool);
            font-weight: bold;
        }

        .warning-list li::before {
            content: '⚠';
            color: var(--earth-warm);
        }

        .tip-list li::before {
            content: '💡';
        }

        .faq-item {
            margin-bottom: var(--space-lg);
            border: 1px solid rgba(107, 115, 255, 0.1);
            border-radius: var(--border-radius-sm);
            overflow: hidden;
        }

        .faq-question {
            background: var(--surface-alt);
            padding: var(--space-md) var(--space-lg);
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            transition: var(--transition);
        }

        .faq-question:hover {
            background: rgba(107, 115, 255, 0.05);
        }

        .faq-question h3 {
            font-size: var(--font-size-lg);
            font-weight: 500;
            color: var(--text);
            margin: 0;
        }

        .faq-toggle {
            font-size: var(--font-size-xl);
            color: var(--primary);
            transition: var(--transition);
        }

        .faq-answer {
            padding: var(--space-lg);
            background: var(--surface);
            color: var(--text-light);
            line-height: 1.7;
            display: none;
        }

        .sidebar {
            display: flex;
            flex-direction: column;
            gap: var(--space-xl);
        }

        .sidebar-widget {
            background: var(--surface);
            border-radius: var(--border-radius);
            padding: var(--space-lg);
            box-shadow: var(--shadow);
            border: 1px solid rgba(107, 115, 255, 0.1);
        }

        .sidebar-widget h3 {
            font-size: var(--font-size-xl);
            font-weight: 600;
            color: var(--text);
            margin-bottom: var(--space-md);
        }

        .related-calculator {
            padding: var(--space-md);
            margin-bottom: var(--space-md);
            background: var(--surface-alt);
            border-radius: var(--border-radius-sm);
            transition: var(--transition);
            cursor: pointer;
            border: 1px solid transparent;
        }

        .related-calculator:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow);
            border-color: var(--primary-light);
        }

        .related-calculator h4 {
            font-size: var(--font-size-base);
            font-weight: 500;
            color: var(--text);
            margin-bottom: var(--space-xs);
        }

        .related-calculator p {
            font-size: var(--font-size-sm);
            color: var(--text-light);
            margin: 0;
        }

        @media (max-width: 768px) {
            .main-content {
                grid-template-columns: 1fr;
                gap: var(--space-xl);
                padding: var(--space-xl) var(--space-md);
            }

            .calculator-tags {
                gap: var(--space-sm);
            }

            .tag {
                font-size: var(--font-size-xs);
                padding: 0.375rem 0.75rem;
            }
        }
    </style>
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar">
        <div class="nav-container">
            <a href="/" class="logo">🧮 Smart Calculator Hub</a>
            <button class="mobile-menu-toggle">☰</button>
            <ul class="nav-menu">
                <li><a href="/" class="nav-link">Home</a></li>
                <li><a href="/#categories" class="nav-link">Categories</a></li>
                <li><a href="/#featured" class="nav-link">Browse All</a></li>
                <li><a href="/legal/about.html" class="nav-link">About</a></li>
            </ul>
        </div>
    </nav>

    <!-- Breadcrumb Navigation -->
    <div class="breadcrumb">
        <div class="container">
            <nav class="breadcrumb-nav">
                <a href="/" class="breadcrumb-link">Home</a>
                <span class="breadcrumb-separator">→</span>
                <a href="{{CATEGORY_URL}}" class="breadcrumb-link">{{CATEGORY_NAME}}</a>
                <span class="breadcrumb-separator">→</span>
                <span>{{CALCULATOR_NAME}}</span>
            </nav>
        </div>
    </div>

    <!-- Calculator Header -->
    <section class="calculator-header">
        <div class="container">
            <h1>{{CALCULATOR_NAME}}</h1>
            <p>{{CALCULATOR_DESCRIPTION}}</p>
            <div class="calculator-tags">
                {{CALCULATOR_TAGS}}
            </div>
        </div>
    </section>

    <!-- Main Content -->
    <div class="main-content">
        <div class="calculator-content">
            <!-- Calculator Tool -->
            <div class="calculator-tool">
                <div class="tool-header">
                    <div class="tool-icon">{{CALCULATOR_ICON}}</div>
                    <div>
                        <h2>{{CALCULATOR_NAME}}</h2>
                        <p style="color: var(--text-light); margin: 0;">Enter your details below for accurate results</p>
                    </div>
                </div>

                <form id="calculator-form">
                    {{CALCULATOR_FORM_FIELDS}}
                    
                    <button type="submit" class="btn btn-primary btn-large">{{CALCULATOR_ICON}} Calculate Results</button>

                    <!-- Results Container -->
                    <div id="results" class="results-container">
                        {{RESULTS_TEMPLATE}}
                    </div>
                </form>
            </div>

            {{EDUCATIONAL_CONTENT}}
        </div>

        <!-- Sidebar -->
        <div class="sidebar">
            {{SIDEBAR_CONTENT}}
        </div>
    </div>

    <!-- JavaScript -->
    <script src="/assets/js/config.js"></script>
    <script src="/assets/js/shared.js"></script>
    <script src="/assets/js/calculator-core.js"></script>
    <script>
        {{CALCULATOR_SPECIFIC_JS}}
    </script>
</body>
</html>
`;

// Export template for use in build scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CALCULATOR_TEMPLATE };
}