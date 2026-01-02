// Bill Analyzer - Main JavaScript File
class BillAnalyzer {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.sampleBills = this.generateSampleBills();
    }

    initializeElements() {
        this.uploadZone = document.getElementById('uploadZone');
        this.fileInput = document.getElementById('billFile');
        this.analyzeBtn = document.getElementById('analyzeBtn');
        this.loadingState = document.getElementById('loadingState');
        this.resultsSection = document.getElementById('resultsSection');
        this.billSummary = document.getElementById('billSummary');
        this.chargeBreakdown = document.getElementById('chargeBreakdown');
        this.aiExplanation = document.getElementById('aiExplanation');
        this.savingsTips = document.getElementById('savingsTips');
    }

    bindEvents() {
        // Upload zone click
        this.uploadZone.addEventListener('click', () => {
            this.fileInput.click();
        });

        // File input change
        this.fileInput.addEventListener('change', (e) => {
            this.handleFileUpload(e.target.files[0]);
        });

        // Drag and drop
        this.uploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.uploadZone.style.borderColor = '#4FD1C7';
            this.uploadZone.style.backgroundColor = 'rgba(56, 178, 172, 0.1)';
        });

        this.uploadZone.addEventListener('dragleave', () => {
            this.uploadZone.style.borderColor = '#38B2AC';
            this.uploadZone.style.backgroundColor = 'transparent';
        });

        this.uploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            this.uploadZone.style.borderColor = '#38B2AC';
            this.uploadZone.style.backgroundColor = 'transparent';
            
            const file = e.dataTransfer.files[0];
            if (file) {
                this.handleFileUpload(file);
            }
        });

        // Analyze button
        this.analyzeBtn.addEventListener('click', () => {
            this.analyzeBill();
        });
    }

    handleFileUpload(file) {
        if (!file) return;

        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
        if (!validTypes.includes(file.type)) {
            this.showNotification('Please upload a valid image or PDF file', 'error');
            return;
        }

        // Show file info
        const fileInfo = document.createElement('div');
        fileInfo.className = 'mt-4 p-4 bg-white bg-opacity-20 rounded-lg';
        fileInfo.innerHTML = `
            <div class="flex items-center justify-between text-white">
                <div class="flex items-center space-x-3">
                    <i class="fas fa-file-alt"></i>
                    <span>${file.name}</span>
                    <span class="text-sm opacity-75">(${(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="text-red-300 hover:text-red-100">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Remove existing file info
        const existingInfo = this.uploadZone.querySelector('.mt-4');
        if (existingInfo) existingInfo.remove();
        
        this.uploadZone.appendChild(fileInfo);
        this.analyzeBtn.disabled = false;
        this.analyzeBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }

    generateSampleBills() {
        return [
            {
                type: "Electricity Bill",
                provider: "TSSPDCL",
                amount: 87338,
                period: "JUL-AUG 2022",
                consumption: 8672,
                charges: {
                    "Energy Charges": 85744.40,
                    "Fixed Charges": 2.00,
                    "Electricity Tax": 180,
                    "Other Charges": 200
                },
                explanation: "This TSSPDCL electricity bill is for a domestic connection with a contracted load of 3.18 kW. During the billing period of 20 days, the total consumption recorded was 8672 units, which is significantly high. The major portion of the bill comes from energy charges, which are calculated based on slab-wise tariffs applied by TSSPDCL. Additional amounts include customer charges, electricity duty mandated by the state government, and arrears from previous unpaid balances",
                savings: [
                "Monitor heavy appliances like air conditioners, water heaters, and motors, as they consume large units",
                "Use energy-efficient appliances with 4 or 5-star ratings",
                "Switch off high-load devices when not required to reduce unit consumption",
                "Install solar panels to offset high energy usage",
                "Check for wiring leakage or faulty meters if consumption seems unusually high"
                ]
            },
        ];
    }

    async analyzeBill() {
        const file = this.fileInput.files[0];
        if (!file) {
            this.showNotification('Please upload a bill first', 'error');
            return;
        }

        // Show loading state
        this.loadingState.classList.remove('hidden');
        this.resultsSection.classList.add('hidden');
        this.analyzeBtn.disabled = true;
        this.analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Analyzing...';

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000));

        // Get random sample bill for demo
        const sampleBill = this.sampleBills[Math.floor(Math.random() * this.sampleBills.length)];
        
        // Display results
        this.displayResults(sampleBill);
        
        // Hide loading state
        this.loadingState.classList.add('hidden');
        this.resultsSection.classList.remove('hidden');
        this.resultsSection.classList.add('fade-in');
        
        // Reset button
        this.analyzeBtn.disabled = false;
        this.analyzeBtn.innerHTML = '<i class="fas fa-magic mr-2"></i>Analyze My Bill';
    }

    displayResults(bill) {
        // Bill Summary
        this.billSummary.innerHTML = `
            <div class="flex justify-between items-center mb-2">
                <span class="text-gray-600">Bill Type:</span>
                <span class="font-semibold">${bill.type}</span>
            </div>
            <div class="flex justify-between items-center mb-2">
                <span class="text-gray-600">Provider:</span>
                <span class="font-semibold">${bill.provider}</span>
            </div>
            <div class="flex justify-between items-center mb-2">
                <span class="text-gray-600">Period:</span>
                <span class="font-semibold">${bill.period}</span>
            </div>
            <div class="flex justify-between items-center mb-2">
                <span class="text-gray-600">Consumption:</span>
                <span class="font-semibold">${bill.consumption} ${bill.type.includes('Electricity') ? 'units' : bill.type.includes('Water') ? 'KL' : 'cubic meters'}</span>
            </div>
            <div class="flex justify-between items-center text-lg border-t pt-2 mt-2">
                <span class="text-gray-600">Total Amount:</span>
                <span class="font-bold text-[#38B2AC]">₹${bill.amount.toLocaleString()}</span>
            </div>
        `;

        // Charge Breakdown
        this.chargeBreakdown.innerHTML = Object.entries(bill.charges).map(([charge, amount]) => `
            <div class="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span class="text-sm">${charge}</span>
                <span class="font-semibold">₹${amount.toLocaleString()}</span>
            </div>
        `).join('');

        // AI Explanation
        this.aiExplanation.innerHTML = `
            <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-gradient-to-br from-[#38B2AC] to-[#4FD1C7] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i class="fas fa-robot text-white text-sm"></i>
                </div>
                <div>
                    <p class="text-gray-700 leading-relaxed">${bill.explanation}</p>
                    <div class="mt-3 flex items-center space-x-2 text-sm text-gray-500">
                        <i class="fas fa-info-circle"></i>
                        <span>Analysis based on current tariff structure and consumption patterns</span>
                    </div>
                </div>
            </div>
        `;

        // Savings Tips
        this.savingsTips.innerHTML = bill.savings.map((tip, index) => `
            <div class="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm">
                <div class="w-6 h-6 bg-gradient-to-br from-[#10b981] to-[#34d399] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span class="text-white text-xs font-bold">${index + 1}</span>
                </div>
                <p class="text-sm text-gray-700">${tip}</p>
            </div>
        `).join('');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-6 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
            type === 'error' ? 'bg-red-500 text-white' : 'bg-[#38B2AC] text-white'
        }`;
        notification.innerHTML = `
            <div class="flex items-center space-x-3">
                <i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="ml-auto text-white hover:text-gray-200">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BillAnalyzer();
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Add particle effect to hero section
    createParticleEffect();
});

function createParticleEffect() {
    const heroSection = document.querySelector('section');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-1 h-1 bg-white bg-opacity-20 rounded-full';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        heroSection.appendChild(particle);
    }
    
    // Add floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
        }
    `;
    document.head.appendChild(style);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add dynamic background effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('body');
    const speed = scrolled * 0.5;
    
    parallax.style.backgroundPosition = `center ${speed}px`;
});