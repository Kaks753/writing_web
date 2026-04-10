// Enhanced JavaScript for Academic Writing Services Website with Dark Mode
(function() {
    'use strict';

    // Utility functions
    const Utils = {
        debounce: function(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        storage: {
            set: function(key, value) {
                try {
                    localStorage.setItem(key, JSON.stringify(value));
                } catch (e) {
                    console.warn('Local storage not available:', e);
                }
            },
            get: function(key, defaultValue = null) {
                try {
                    const item = localStorage.getItem(key);
                    return item ? JSON.parse(item) : defaultValue;
                } catch (e) {
                    console.warn('Error reading from local storage:', e);
                    return defaultValue;
                }
            },
            remove: function(key) {
                try {
                    localStorage.removeItem(key);
                } catch (e) {
                    console.warn('Error removing from local storage:', e);
                }
            }
        }
    };

    // Theme Manager (Dark/Light Mode)
    const ThemeManager = {
        init: function() {
            this.loadTheme();
            this.bindEvents();
        },

        loadTheme: function() {
            const savedTheme = Utils.storage.get('theme', 'light');
            this.setTheme(savedTheme);
        },

        setTheme: function(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            const icon = document.querySelector('#themeToggle i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
            Utils.storage.set('theme', theme);
        },

        toggleTheme: function() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            this.setTheme(newTheme);
        },

        bindEvents: function() {
            const themeToggle = document.getElementById('themeToggle');
            if (themeToggle) {
                themeToggle.addEventListener('click', () => this.toggleTheme());
            }
        }
    };

    // Mobile Menu Manager
    const MobileMenuManager = {
        init: function() {
            this.menu = document.getElementById('mobileMenu');
            this.bindEvents();
        },

        bindEvents: function() {
            // Mobile menu toggle is handled by global function
        },

        toggle: function() {
            if (this.menu) {
                this.menu.classList.toggle('active');
            }
        },

        close: function() {
            if (this.menu) {
                this.menu.classList.remove('active');
            }
        }
    };

    // Back to Top Button
    const BackToTop = {
        init: function() {
            this.button = document.getElementById('backToTop');
            this.bindEvents();
        },

        bindEvents: function() {
            if (this.button) {
                window.addEventListener('scroll', Utils.debounce(() => this.toggleVisibility(), 100));
            }
        },

        toggleVisibility: function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 300) {
                this.show();
            } else {
                this.hide();
            }
        },

        show: function() {
            if (this.button && !this.button.classList.contains('visible')) {
                this.button.classList.remove('hidden');
                this.button.classList.add('visible');
                this.button.style.display = 'flex';
            }
        },

        hide: function() {
            if (this.button && this.button.classList.contains('visible')) {
                this.button.classList.remove('visible');
                this.button.classList.add('hidden');
                
                setTimeout(() => {
                    if (this.button.classList.contains('hidden')) {
                        this.button.style.display = 'none';
                        this.button.classList.remove('hidden');
                    }
                }, 400);
            }
        }
    };

    // Service Toggle
    const ServiceToggle = {
        init: function() {
            this.bindEvents();
            this.loadSavedPreference();
        },

        bindEvents: function() {
            const writingToggle = document.getElementById('writingToggle');
            const techToggle = document.getElementById('techToggle');
            
            if (writingToggle) writingToggle.addEventListener('click', () => this.toggleService('writing'));
            if (techToggle) techToggle.addEventListener('click', () => this.toggleService('tech'));
        },

        toggleService: function(type) {
            const writingServices = document.getElementById('writingServices');
            const techServices = document.getElementById('techServices');
            const writingToggle = document.getElementById('writingToggle');
            const techToggle = document.getElementById('techToggle');
            
            if (!writingServices || !techServices) return;

            if (type === 'writing') {
                writingServices.style.display = 'grid';
                techServices.style.display = 'none';
                writingToggle?.classList.add('active');
                techToggle?.classList.remove('active');
            } else {
                writingServices.style.display = 'none';
                techServices.style.display = 'grid';
                writingToggle?.classList.remove('active');
                techToggle?.classList.add('active');
            }
            
            Utils.storage.set('preferredService', type);
        },

        loadSavedPreference: function() {
            const savedService = Utils.storage.get('preferredService', 'writing');
            this.toggleService(savedService);
        }
    };

    // Calculator - RESET ON PAGE REFRESH
    const Calculator = {
        defaults: {
            serviceType: 'essay',
            wordCount: 1000,
            deadline: '1w',
            complexity: 'intermediate'
        },
        
        init: function() {
            // IMPORTANT: Clear saved data on page load to reset calculator
            Utils.storage.remove('calculatorData');
            
            this.resetToDefaults();
            this.bindEvents();
        },

        resetToDefaults: function() {
            // Reset all inputs to default values
            const inputs = {
                serviceType: document.getElementById('serviceType'),
                wordCount: document.getElementById('wordCount'),
                deadline: document.getElementById('deadline'),
                complexity: document.getElementById('complexity')
            };

            Object.keys(inputs).forEach(key => {
                if (inputs[key]) {
                    inputs[key].value = this.defaults[key];
                }
            });

            this.updateCalculator();
        },

        bindEvents: function() {
            const inputs = ['serviceType', 'wordCount', 'deadline', 'complexity'];
            inputs.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.addEventListener('input', Utils.debounce(() => this.updateCalculator(), 300));
                    element.addEventListener('change', () => this.updateCalculator());
                }
            });
        },

        updateCalculator: function() {
            const serviceType = document.getElementById('serviceType')?.value || this.defaults.serviceType;
            const wordCount = parseInt(document.getElementById('wordCount')?.value) || this.defaults.wordCount;
            const deadline = document.getElementById('deadline')?.value || this.defaults.deadline;
            const complexity = document.getElementById('complexity')?.value || this.defaults.complexity;
            
            if (wordCount <= 0) {
                // Reset to default if invalid
                const wordCountInput = document.getElementById('wordCount');
                if (wordCountInput) {
                    wordCountInput.value = this.defaults.wordCount;
                }
                return;
            }
            
            this.updateLabels(serviceType);
            const pricing = this.calculatePricing(serviceType, wordCount, deadline, complexity);
            this.updatePricingDisplay(pricing);
        },

        updateLabels: function(serviceType) {
            const countLabel = document.getElementById('countLabel');
            const wordCountInput = document.getElementById('wordCount');
            
            if (!countLabel || !wordCountInput) return;
            
            const labelConfig = {
                'essay': { label: 'Word Count', placeholder: 'Enter word count' },
                'nursing': { label: 'Word Count', placeholder: 'Enter word count' },
                'research': { label: 'Word Count', placeholder: 'Enter word count' },
                'casestudy': { label: 'Word Count', placeholder: 'Enter word count' },
                'dissertation': { label: 'Word Count', placeholder: 'Enter word count' },
                'resume': { label: 'Number of Pages', placeholder: 'Enter number of pages' },
                'magazine': { label: 'Word Count', placeholder: 'Enter word count' },
                'powerpoint': { label: 'Number of Slides', placeholder: 'Enter number of slides' },
                'excel': { label: 'Complexity Level (1-10)', placeholder: 'Enter complexity (1-10)' },
                'infographic': { label: 'Number of Graphics', placeholder: 'Enter number of graphics' },
                'datacleaning': { label: 'Estimated Hours', placeholder: 'Enter estimated hours' },
                'dataanalysis': { label: 'Complexity Level (1-10)', placeholder: 'Enter complexity (1-10)' },
                'machinelearning': { label: 'Complexity Level (1-10)', placeholder: 'Enter complexity (1-10)' }
            };
            
            const config = labelConfig[serviceType] || labelConfig['essay'];
            countLabel.textContent = config.label;
            wordCountInput.placeholder = config.placeholder;
        },

        calculatePricing: function(serviceType, wordCount, deadline, complexity) {
            let basePrice = 0;
            
            // Updated pricing rules reflecting current market rates
            const pricingRules = {
                'essay': () => wordCount * 0.015, // Increased from 0.01
                'nursing': () => wordCount * 0.018, // Increased from 0.012
                'research': () => wordCount * 0.025, // Increased from 0.02
                'casestudy': () => wordCount * 0.022, // Increased from 0.018
                'dissertation': () => wordCount * 0.030, // Increased from 0.025
                'resume': () => Math.max(30, wordCount * 30), // Increased minimum
                'magazine': () => wordCount * 0.020, // Increased from 0.015
                'powerpoint': () => Math.max(15, wordCount * 3), // Increased minimum and rate
                'excel': () => Math.max(35, wordCount * 7), // Increased
                'infographic': () => Math.max(20, wordCount * 10), // Increased
                'datacleaning': () => Math.max(25, wordCount * 4), // Increased
                'dataanalysis': () => Math.max(40, wordCount * 3), // Increased
                'machinelearning': () => Math.max(250, wordCount * 3) // Increased
            };
            
            basePrice = pricingRules[serviceType] ? pricingRules[serviceType]() : wordCount * 0.015;
            
            const complexityMultipliers = {
                'basic': 1.0,
                'intermediate': 1.3, // Increased from 1.2
                'advanced': 1.6, // Increased from 1.5
                'expert': 2.2 // Increased from 2.0
            };
            
            const urgencyMultipliers = {
                '24h': 2.8, // Increased from 2.5
                '48h': 2.0, // Increased from 1.8
                '3d': 1.4, // Increased from 1.3
                '1w': 1.0,
                '2w': 0.9,
                '1m': 0.85 // Increased from 0.8
            };
            
            const complexityMultiplier = complexityMultipliers[complexity] || 1.0;
            const urgencyMultiplier = urgencyMultipliers[deadline] || 1.0;
            
            const totalPrice = basePrice * complexityMultiplier * urgencyMultiplier;
            
            return {
                basePrice,
                complexityMultiplier,
                urgencyMultiplier,
                totalPrice,
                isRushOrder: deadline === '24h' || deadline === '48h'
            };
        },

        updatePricingDisplay: function(pricing) {
            const elements = {
                basePrice: document.getElementById('basePrice'),
                complexityMultiplier: document.getElementById('complexityMultiplier'),
                urgencyMultiplier: document.getElementById('urgencyMultiplier'),
                totalPrice: document.getElementById('totalPrice'),
                priceDisplay: document.getElementById('priceDisplay')
            };
            
            Object.keys(elements).forEach(key => {
                if (elements[key]) {
                    switch(key) {
                        case 'basePrice':
                        case 'totalPrice':
                        case 'priceDisplay':
                            elements[key].textContent = `$${pricing[key === 'priceDisplay' ? 'totalPrice' : key].toFixed(2)}`;
                            break;
                        case 'complexityMultiplier':
                        case 'urgencyMultiplier':
                            elements[key].textContent = `${pricing[key].toFixed(1)}x`;
                            break;
                    }
                }
            });
            
            const urgencyBadge = document.getElementById('urgencyBadge');
            if (urgencyBadge) {
                urgencyBadge.style.display = pricing.isRushOrder ? 'block' : 'none';
            }
        }
    };

    // Portfolio Manager
    const PortfolioManager = {
        init: function() {
            this.bindEvents();
        },

        bindEvents: function() {
            const portfolioItems = document.querySelectorAll('.portfolio-item');
            portfolioItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    const sampleType = item.dataset.sampleType || 'academic';
                    this.openSamples(sampleType);
                });
            });
        },

        openSamples: function(type) {
            const modal = document.getElementById('samplesModal');
            const content = document.getElementById('samplesContent');
            
            if (!modal || !content) return;
            
            const sampleContent = this.generateSampleContent(type);
            content.innerHTML = sampleContent;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        },

        generateSampleContent: function(type) {
            const samples = {
                'academic': {
                    title: 'Academic Research Sample',
                    description: 'Sample: Impact of Technology on Modern Education',
                    excerpt: 'The integration of technology in educational settings has fundamentally transformed the learning landscape, creating unprecedented opportunities for personalized learning experiences while simultaneously presenting unique challenges for educators and students alike. This comprehensive analysis explores the multifaceted relationship between technological advancement and pedagogical innovation...',
                    color: 'blue'
                },
                'case': {
                    title: 'Case Study Analysis Sample',
                    description: 'Sample: Netflix Business Model Analysis',
                    excerpt: 'Netflix\'s transformation from a DVD rental service to a global streaming giant represents one of the most successful business model pivots in recent history. The company\'s strategic focus on original content production, data-driven personalization, and aggressive international expansion has created sustainable competitive advantages that distinguish it from traditional media companies...',
                    color: 'green'
                },
                'essay': {
                    title: 'Essay Writing Sample',
                    description: 'Sample: The Role of Artificial Intelligence in Healthcare',
                    excerpt: 'Artificial intelligence is revolutionizing healthcare delivery by enhancing diagnostic accuracy, streamlining administrative processes, and enabling predictive medicine. However, the integration of AI systems in healthcare settings raises important ethical considerations regarding patient privacy, algorithmic bias, and the human element in medical care. This essay critically examines both the promises and perils of AI in modern healthcare...',
                    color: 'purple'
                },
                'powerpoint': {
                    title: 'PowerPoint Design Sample',
                    description: 'Sample: Corporate Strategy Presentation',
                    excerpt: 'Features: Clean and modern layout design, smoothly animated charts and graphs, consistent professional branding throughout, strategic use of color psychology, and engaging visual elements that effectively communicate complex business data. Each slide is optimized for maximum impact and audience engagement.',
                    color: 'gray'
                },
                'excel': {
                    title: 'Excel Analytics Sample',
                    description: 'Sample: Sales Performance Dashboard',
                    excerpt: 'Features: Real-time data updates and synchronization, interactive filters and drill-down capabilities, dynamic pivot tables with automated calculations, advanced conditional formatting for instant insights, professional charts and visualizations, and comprehensive KPI tracking that provides actionable business intelligence at a glance.',
                    color: 'yellow'
                },
                'data': {
                    title: 'Data Visualization Sample',
                    description: 'Sample: Market Research Analysis',
                    excerpt: 'Transformed raw survey data from 1,000+ respondents into compelling visualizations including interactive heat maps, longitudinal trend analyses, multidimensional correlation matrices, and predictive modeling results. The comprehensive analysis guided strategic business decisions with clear, data-driven recommendations backed by statistical significance testing.',
                    color: 'red'
                }
            };
            
            const sample = samples[type] || samples['academic'];
            
            return `
                <h2 class="text-2xl font-bold mb-4 text-gray-900" style="color: var(--text-primary);">${sample.title}</h2>
                <div class="bg-gray-50 p-6 rounded-lg mb-4" style="background: var(--surface-secondary);">
                    <h3 class="font-semibold mb-2" style="color: var(--text-primary);">${sample.description}</h3>
                    <p class="text-gray-600 mb-4" style="color: var(--text-secondary);">Professional ${type} writing with guaranteed quality and timely delivery. All samples demonstrate the high standard of work you can expect.</p>
                    <div class="bg-white p-4 rounded border-l-4 border-${sample.color}-500" style="background: var(--surface-primary);">
                        <p class="text-sm italic" style="color: var(--text-secondary);">"${sample.excerpt}"</p>
                    </div>
                </div>
                <div class="text-center">
                    <p class="text-gray-600 mb-4" style="color: var(--text-secondary);">Want to see the full sample or discuss your ${type} needs?</p>
                    <div class="space-y-2">
                        <a href="https://wa.me/254740624253?text=Hello%20Steve%2C%20I%20would%20like%20to%20request%20a%20sample%20of%20your%20${type}%20work." 
                           target="_blank" class="whatsapp-button w-full text-center">
                            <i class="fab fa-whatsapp"></i>
                            <span>Request Full Sample via WhatsApp</span>
                        </a>
                        <a href="mailto:musyokas753@gmail.com?subject=Sample%20Request%20-%20${type}&body=Hello%20Steve%2C%0D%0A%0D%0AI%20would%20like%20to%20request%20a%20sample%20of%20your%20${type}%20work.%0D%0A%0D%0APlease%20send%20me%20a%20relevant%20sample%20that%20demonstrates%20your%20writing%20quality%20and%20expertise.%0D%0A%0D%0AThank%20you%2C%0D%0A%5BYour%20name%5D" 
                           class="gmail-button w-full text-center">
                            <i class="fas fa-envelope"></i>
                            <span>Request via Email</span>
                        </a>
                    </div>
                </div>
            `;
        }
    };

    // Global functions
    window.toggleTheme = function() {
        ThemeManager.toggleTheme();
    };

    window.toggleMobileMenu = function() {
        MobileMenuManager.toggle();
    };

    window.toggleService = function(type) {
        ServiceToggle.toggleService(type);
    };

    window.openCalculator = function() {
        const modal = document.getElementById('calculatorModal');
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            // Reset calculator to defaults when opened
            Calculator.resetToDefaults();
        }
    };

    window.closeCalculator = function() {
        const modal = document.getElementById('calculatorModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    window.openSamples = function(type) {
        PortfolioManager.openSamples(type);
    };

    window.closeSamples = function() {
        const modal = document.getElementById('samplesModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    window.showDiscount = function() {
        const popup = document.getElementById('discountPopup');
        if (popup) {
            popup.style.display = 'block';
        }
    };

    window.hideDiscount = function() {
        const popup = document.getElementById('discountPopup');
        if (popup) {
            popup.style.display = 'none';
        }
    };

    window.scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Modal management - click outside to close
    window.addEventListener('click', (event) => {
        const modals = ['calculatorModal', 'samplesModal'];
        modals.forEach(modalId => {
            const modal = document.getElementById(modalId);
            if (modal && event.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });

        // Close discount popup when clicking outside
        const discountPopup = document.getElementById('discountPopup');
        if (discountPopup && !discountPopup.contains(event.target) && discountPopup.style.display === 'block') {
            const isDiscountButton = event.target.closest('button[onclick*="showDiscount"]');
            if (!isDiscountButton) {
                hideDiscount();
            }
        }
    });

    // Escape key handling
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            const modals = document.querySelectorAll('.modal[style*="block"]');
            modals.forEach(modal => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
            
            const popup = document.getElementById('discountPopup');
            if (popup && popup.style.display === 'block') {
                popup.style.display = 'none';
            }

            // Close mobile menu
            MobileMenuManager.close();
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return; // Skip empty anchors
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                // Close mobile menu if open
                MobileMenuManager.close();
                
                // Smooth scroll to target
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Initialize all modules when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        try {
            ThemeManager.init();
            MobileMenuManager.init();
            BackToTop.init();
            ServiceToggle.init();
            Calculator.init();
            PortfolioManager.init();
            
            // Show discount popup after 3 seconds (not 30)
            setTimeout(() => {
                showDiscount();
            }, 3000);
              
            console.log('✅ Steve Kaks Website: All modules initialized successfully');
            console.log('💡 Features: Dark Mode, Calculator Reset, Mobile Menu, Smooth Scrolling');
        } catch (error) {
            console.error('❌ Error initializing website modules:', error);
        }
    });

    // Page visibility handling - reset calculator when page becomes visible
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) {
            // Page is now visible (user returned to tab)
            Calculator.resetToDefaults();
        }
    });

})();
