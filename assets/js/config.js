// Configuration JavaScript - This loads your website settings

// This is where your website stores its data
const SiteConfig = {
    // Website information
    name: "Smart Calculator Hub",
    description: "Professional calculators for life's important decisions",
    
    // Store the configuration data
    categories: {},
    calculators: {},
    
    // Function to load categories from the JSON file
    async loadCategories() {
        try {
            const response = await fetch('/config/categories.json');
            const data = await response.json();
            this.categories = data.categories;
            console.log('Categories loaded successfully!');
            return this.categories;
        } catch (error) {
            console.log('Could not load categories:', error);
            return {};
        }
    },
    
    // Function to load calculators from the JSON file
    async loadCalculators() {
        try {
            const response = await fetch('/config/calculators.json');
            const data = await response.json();
            this.calculators = data.calculators;
            console.log('Calculators loaded successfully!');
            return this.calculators;
        } catch (error) {
            console.log('Could not load calculators:', error);
            return {};
        }
    },
    
    // Function to get active categories (ones that are ready)
    getActiveCategories() {
        const active = {};
        for (const [key, category] of Object.entries(this.categories)) {
            if (category.status === 'active') {
                active[key] = category;
            }
        }
        return active;
    },
    
    // Function to get featured calculators (ones to show on homepage)
    getFeaturedCalculators() {
        const featured = {};
        for (const [key, calculator] of Object.entries(this.calculators)) {
            if (calculator.featured && calculator.status === 'active') {
                featured[key] = calculator;
            }
        }
        return featured;
    },
    
    // Initialize function - loads everything when the page starts
    async init() {
        console.log('Starting Smart Calculator Hub...');
        await this.loadCategories();
        await this.loadCalculators();
        console.log('Website configuration loaded!');
    }
};

// Start loading the configuration when the page loads
document.addEventListener('DOMContentLoaded', function() {
    SiteConfig.init();
});