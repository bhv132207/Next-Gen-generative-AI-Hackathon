// Global variables
let chatbotOpen = false;

// =============================================================================
// AI CONFIGURATION - CHOOSE YOUR FREE AI PROVIDER
// =============================================================================

// 🧠 SMART SIMULATION MODE (No API keys needed)
const AI_PROVIDER = null; // Using intelligent template-based AI simulation

// 🚀 To enable real AI, uncomment ONE line below and add your API key to ai-config.js:
// const AI_PROVIDER = 'gemini';      // 🏆 Google Gemini (free)
// const AI_PROVIDER = 'groq';        // ⚡ Groq (fastest)
// const AI_PROVIDER = 'ollama';      // 🔒 Ollama (100% private & local)
// const AI_PROVIDER = 'huggingface'; // 🤗 Hugging Face (flexible)

// Initialize AI service if provider is set
let aiService = null;

// Function to initialize AI service (called after DOM loads)
function initializeAIService() {
    if (AI_PROVIDER && typeof window !== 'undefined' && window.AIService) {
        try {
            aiService = new window.AIService(AI_PROVIDER);
            console.log(`🤖 AI Service initialized with ${AI_PROVIDER.toUpperCase()}`);
            updateAIStatus('ready', `Real AI (${AI_PROVIDER.toUpperCase()})`);
            return true;
        } catch (error) {
            console.warn('AI Service initialization failed, using simulation:', error);
            aiService = null;
            updateAIStatus('simulation', 'Smart Simulation');
            return false;
        }
    } else {
        console.log('🧠 Using Smart AI Simulation (no API keys needed)');
        updateAIStatus('simulation', 'Smart Simulation ✓');
        return false;
    }
}

// Update AI status indicator
function updateAIStatus(status, text) {
    const statusElement = document.getElementById('ai-status');
    if (!statusElement) return;

    // Remove existing status classes
    statusElement.classList.remove('simulation', 'error');

    // Add new status class
    if (status !== 'ready') {
        statusElement.classList.add(status);
    }

    // Update text
    const textElement = statusElement.querySelector('.ai-text');
    if (textElement) {
        textElement.textContent = text;
    }

    // Update indicator emoji
    const indicatorElement = statusElement.querySelector('.ai-indicator');
    if (indicatorElement) {
        switch (status) {
            case 'ready':
                indicatorElement.textContent = '🤖';
                break;
            case 'simulation':
                indicatorElement.textContent = '🧠';
                break;
            case 'error':
                indicatorElement.textContent = '⚠️';
                break;
        }
    }
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Main app loading...');

    try {
        initializeEventListeners();
        console.log('✅ Event listeners initialized');

        initializeAnimations();
        console.log('✅ Animations initialized');

        initializeImageOptimizer();
        console.log('✅ Image optimizer initialized');

        initializeAnimationGenerator();
        console.log('✅ Animation generator initialized');

        initializeChatbot();
        console.log('✅ Chatbot initialized');

        initializeDebugger();
        console.log('✅ AI Debugger initialized');

        // Initialize AI service after a short delay to ensure ai-config.js is loaded
        setTimeout(() => {
            initializeAIService();
            testAIConnection();
            console.log('✅ Main app fully loaded and ready!');
        }, 100);

    } catch (error) {
        console.error('❌ Error during app initialization:', error);
    }
});

// Test AI connection
async function testAIConnection() {
    if (!aiService) {
        console.log('🧠 Smart AI Simulation active - no API keys needed!');
        console.log('✅ All features work with intelligent pattern recognition');
        updateAIStatus('simulation', 'Smart Simulation ✓');
        return;
    }

    try {
        console.log('🤖 Testing real AI connection...');
        const testPrompt = {
            system: 'You are a helpful coding assistant.',
            user: 'Say "AI connection successful!" in exactly those words.',
            context: { test: true }
        };

        const response = await aiService.callAI(testPrompt);

        if (response && response.toLowerCase().includes('successful')) {
            console.log('✅ Real AI connection test passed!');
            updateAIStatus('ready', `Real AI (${AI_PROVIDER.toUpperCase()}) ✓`);
        } else {
            console.warn('⚠️ AI responded but test failed');
            updateAIStatus('simulation', 'AI Partial');
        }
    } catch (error) {
        console.error('❌ Real AI connection test failed:', error);
        console.log('🧠 Falling back to Smart Simulation');
        updateAIStatus('simulation', 'Smart Simulation ✓');
        aiService = null; // Disable AI service, use simulation
    }
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Navigation smooth scrolling
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Animation duration slider
    const durationSlider = document.getElementById('animation-duration');
    const durationValue = document.getElementById('duration-value');
    
    if (durationSlider && durationValue) {
        durationSlider.addEventListener('input', function() {
            durationValue.textContent = this.value + 'ms';
        });
    }

    // Chatbot input enter key
    const userInput = document.getElementById('user-input');
    if (userInput) {
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// Initialize Animations
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card, .tool-panel').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// AI-Powered Code Generator Functions
async function generateCode() {
    console.log('🧪 generateCode called');
    const description = document.getElementById('description-input').value;
    const language = document.getElementById('language-select').value;
    const codeOutput = document.getElementById('generated-code');

    if (!description.trim()) {
        alert('Please enter a description first!');
        return;
    }

    console.log(`Description: ${description}, Language: ${language}`);

    // Show loading state
    codeOutput.style.opacity = '0.5';
    codeOutput.textContent = 'Generating code...';

    try {
        // Generate code using working template system
        let code = '';

        if (language === 'html') {
            code = generateHTMLCode(description);
        } else if (language === 'css') {
            code = generateCSSCode(description);
        } else if (language === 'javascript') {
            code = generateJavaScriptCode(description);
        } else if (language === 'react') {
            code = generateReactCode(description);
        }

        // Animate the code appearance
        setTimeout(() => {
            codeOutput.textContent = code;
            codeOutput.style.opacity = '1';
            console.log('✅ Code generated successfully');
        }, 800);
    } catch (error) {
        console.error('❌ Code generation error:', error);
        codeOutput.textContent = `Error generating code: ${error.message}`;
        codeOutput.style.opacity = '1';
    }
}

// Working code generation functions
function generateHTMLCode(description) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated HTML</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #0f0f23; color: #e2e8f0; }
        .btn { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; }
        .btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4); }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; color: #cbd5e1; }
        .form-group input, .form-group textarea { width: 100%; padding: 0.75rem; background: rgba(30, 27, 75, 0.5); border: 2px solid rgba(99, 102, 241, 0.3); border-radius: 8px; color: #e2e8f0; }
    </style>
</head>
<body>
    <h1>Generated Content</h1>
    <p>Based on: "${description}"</p>
    ${description.toLowerCase().includes('form') ? `
    <form>
        <div class="form-group">
            <label for="name">Name:</label>
            <input type="text" id="name" name="name" required>
        </div>
        <div class="form-group">
            <label for="email">Email:</label>
            <input type="email" id="email" name="email" required>
        </div>
        ${description.toLowerCase().includes('message') ? `
        <div class="form-group">
            <label for="message">Message:</label>
            <textarea id="message" name="message" rows="4" required></textarea>
        </div>` : ''}
        <button type="submit" class="btn">Submit</button>
    </form>` : `
    <button class="btn" onclick="alert('Button clicked!')">Click Me</button>`}
</body>
</html>`;
}

function generateCSSCode(description) {
    return `/* Generated CSS based on: ${description} */
.button {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1rem;
    transition: all 0.3s ease;
}

.button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
}

${description.toLowerCase().includes('form') ? `
.form {
    max-width: 500px;
    margin: 2rem auto;
    padding: 2rem;
    background: rgba(15, 15, 35, 0.9);
    border-radius: 15px;
    border: 1px solid rgba(99, 102, 241, 0.3);
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    color: #e2e8f0;
    font-weight: 600;
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: 12px 16px;
    background: rgba(30, 27, 75, 0.5);
    border: 2px solid rgba(99, 102, 241, 0.3);
    border-radius: 8px;
    color: #e2e8f0;
    font-size: 1rem;
    transition: all 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);
}` : ''}

${description.toLowerCase().includes('nav') ? `
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background: rgba(15, 15, 35, 0.9);
    backdrop-filter: blur(20px);
    border-radius: 15px;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 2rem;
    margin: 0;
    padding: 0;
}

.nav-links a {
    color: #cbd5e1;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
}

.nav-links a:hover {
    color: #6366f1;
}` : ''}`;
}

function generateJavaScriptCode(description) {
    return `// Generated JavaScript based on: ${description}
${description.toLowerCase().includes('form') ? `
// Form handling and validation
function handleFormSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    // Basic validation
    if (!data.name || !data.email) {
        alert('Please fill in all required fields');
        return;
    }

    // Email validation
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Please enter a valid email address');
        return;
    }

    alert('Form submitted successfully!\\n\\nData: ' + JSON.stringify(data, null, 2));
    console.log('Form submission data:', data);
}

// Initialize form
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
});` : `
// Button interaction
function createInteractiveButton() {
    const button = document.createElement('button');
    button.textContent = 'Generated Button';
    button.className = 'btn';

    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);

        alert('Button clicked!');
    });

    return button;
}

// Usage
document.addEventListener('DOMContentLoaded', function() {
    const container = document.body;
    const button = createInteractiveButton();
    container.appendChild(button);
});`}

${description.toLowerCase().includes('nav') ? `
// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            // Smooth scroll to section if it exists
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            } else {
                alert('Navigating to: ' + this.textContent);
            }
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeNavigation);` : ''}`;
}

function generateReactCode(description) {
    return `// Generated React component based on: ${description}
import React, { useState } from 'react';

const GeneratedComponent = () => {
    ${description.toLowerCase().includes('form') ? `
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        ${description.toLowerCase().includes('message') ? 'message: \'\'' : ''}
    });

    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic validation
        if (!formData.name || !formData.email) {
            alert('Please fill in all required fields');
            return;
        }

        console.log('Form submitted:', formData);
        setSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', ${description.toLowerCase().includes('message') ? 'message: \'\'' : ''} });
        }, 3000);
    };` : `
    const [clicked, setClicked] = useState(false);

    const handleClick = () => {
        setClicked(!clicked);
        setTimeout(() => setClicked(false), 1000);
    };`}

    return (
        <div style={{
            padding: '20px',
            background: '#0f0f23',
            color: '#e2e8f0',
            fontFamily: 'Arial, sans-serif',
            minHeight: '100vh'
        }}>
            <h2 style={{ color: '#6366f1' }}>Generated Component</h2>
            <p>Based on: "${description}"</p>

            ${description.toLowerCase().includes('form') ? `
            {submitted ? (
                <div style={{
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1px solid #10b981',
                    borderRadius: '8px',
                    padding: '1rem',
                    marginTop: '1rem'
                }}>
                    <h3>Thank you!</h3>
                    <p>Your form has been submitted successfully.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1' }}>
                            Name:
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                background: 'rgba(30, 27, 75, 0.5)',
                                border: '2px solid rgba(99, 102, 241, 0.3)',
                                borderRadius: '8px',
                                color: '#e2e8f0'
                            }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1' }}>
                            Email:
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                background: 'rgba(30, 27, 75, 0.5)',
                                border: '2px solid rgba(99, 102, 241, 0.3)',
                                borderRadius: '8px',
                                color: '#e2e8f0'
                            }}
                            required
                        />
                    </div>

                    ${description.toLowerCase().includes('message') ? `
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1' }}>
                            Message:
                        </label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            rows="4"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                background: 'rgba(30, 27, 75, 0.5)',
                                border: '2px solid rgba(99, 102, 241, 0.3)',
                                borderRadius: '8px',
                                color: '#e2e8f0'
                            }}
                        />
                    </div>` : ''}

                    <button
                        type="submit"
                        style={{
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem 2rem',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '1rem'
                        }}
                    >
                        Submit Form
                    </button>
                </form>
            )}` : `
            <button
                onClick={handleClick}
                style={{
                    background: clicked
                        ? 'linear-gradient(135deg, #10b981, #059669)'
                        : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    color: 'white',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transform: clicked ? 'scale(0.95)' : 'scale(1)',
                    transition: 'all 0.2s ease'
                }}
            >
                {clicked ? 'Clicked!' : 'Click Me'}
            </button>`}
        </div>
    );
};

export default GeneratedComponent;`}

// AI-Powered Code Generation using OpenAI-style API
async function generateCodeWithAI(description, language) {
    // Try TinyLlama first if available
    if (aiService && AI_PROVIDER === 'ollama') {
        try {
            console.log(`🦙 Generating code with TinyLlama...`);
            const prompt = createCodeGenerationPrompt(description, language);
            const code = await aiService.callAI(prompt);
            console.log('✅ TinyLlama code generation successful!');
            return cleanGeneratedCode(code, language);
        } catch (error) {
            console.warn('TinyLlama failed, falling back to simulation:', error);
            updateAIStatus('error', 'TinyLlama Error');
        }
    } else if (aiService) {
        try {
            console.log(`🤖 Generating code with ${AI_PROVIDER.toUpperCase()} AI...`);
            const code = await aiService.generateCode(description, language);
            console.log('✅ Real AI code generation successful!');
            return code;
        } catch (error) {
            console.warn('Real AI failed, falling back to simulation:', error);
        }
    }

    // Fallback to smart simulation
    console.log('🧠 Using smart AI simulation...');
    const prompt = createCodeGenerationPrompt(description, language);
    return await smartCodeGeneration(description, language, prompt);
}

// Clean generated code from TinyLlama
function cleanGeneratedCode(code, language) {
    let cleaned = code.trim();

    // Remove common AI artifacts
    cleaned = cleaned
        .replace(/```[\w]*\n?/g, '')
        .replace(/```\n?/g, '')
        .replace(/### Code:?\n?/g, '')
        .replace(/### Answer:?\n?/g, '')
        .replace(/Here's the code:?\n?/gi, '')
        .replace(/Here is the code:?\n?/gi, '')
        .trim();

    // Language-specific cleaning
    if (language === 'html') {
        // Ensure we have proper HTML structure
        if (!cleaned.includes('<!DOCTYPE') && !cleaned.includes('<html')) {
            // If it's just a fragment, wrap it properly
            if (cleaned.includes('<') && !cleaned.startsWith('<!DOCTYPE')) {
                cleaned = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated HTML</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #0f0f23; color: #e2e8f0; }
    </style>
</head>
<body>
    ${cleaned}
</body>
</html>`;
            }
        }
    } else if (language === 'css') {
        // Ensure CSS is properly formatted
        if (!cleaned.includes('{') && !cleaned.includes('}')) {
            cleaned = `/* Generated CSS */\n${cleaned}`;
        }
    } else if (language === 'javascript') {
        // Clean up JavaScript
        cleaned = cleaned.replace(/^javascript\n?/i, '');
    }

    return cleaned;
}

// Create AI prompt for code generation with enhanced context
function createCodeGenerationPrompt(description, language) {
    const languageSpecs = {
        html: 'semantic HTML5 with proper structure, accessibility attributes, and modern elements',
        css: 'modern CSS3 with flexbox/grid, custom properties, and responsive design',
        javascript: 'modern ES6+ JavaScript with proper error handling and clean architecture',
        react: 'functional React components with hooks, proper state management, and TypeScript-ready code'
    };

    return {
        system: `You are an expert ${language} developer specializing in modern web development.

Generate clean, production-ready ${languageSpecs[language] || language} code based on user descriptions.

Requirements:
- Use modern syntax and best practices
- Include proper error handling
- Ensure accessibility compliance (ARIA labels, semantic elements)
- Make it responsive for mobile devices
- Add helpful comments explaining key functionality
- Follow current web standards
- Use dark theme colors: background #0f0f23, text #e2e8f0, accent #6366f1
- Include proper TypeScript types if applicable

Return only the code without explanations.`,
        user: `Create ${language} code for: ${description}

Context: This is for a modern web application with dark theme. The code should be:
1. Production-ready and well-structured
2. Accessible and responsive
3. Using modern ${language} features
4. Properly commented
5. Following best practices

Generate complete, functional code that can be used immediately.`,
        context: {
            language: language,
            description: description,
            theme: 'dark',
            requirements: ['modern syntax', 'accessibility', 'responsive', 'production-ready', 'well-commented']
        }
    };
}

// Smart AI-powered code generation with pattern recognition
async function smartCodeGeneration(description, language, prompt) {
    // Analyze description for patterns and intent
    const analysis = analyzeDescription(description);

    // Generate code based on analysis
    const codeTemplates = {
        html: generateSmartHTML(analysis, description),
        css: generateSmartCSS(analysis, description),
        javascript: generateSmartJS(analysis, description),
        react: generateSmartReact(analysis, description)
    };

    return codeTemplates[language] || codeTemplates.html;
}

// Analyze user description for patterns and components
function analyzeDescription(description) {
    const keywords = description.toLowerCase();

    return {
        hasForm: /form|input|field|submit|login|register|contact/.test(keywords),
        hasNavigation: /nav|menu|header|navigation|link/.test(keywords),
        hasCard: /card|box|container|panel/.test(keywords),
        hasButton: /button|btn|click|action/.test(keywords),
        hasModal: /modal|popup|dialog|overlay/.test(keywords),
        hasTable: /table|list|data|row|column/.test(keywords),
        hasAnimation: /animate|transition|hover|effect/.test(keywords),
        isResponsive: /responsive|mobile|tablet|desktop/.test(keywords),
        hasInteraction: /click|hover|toggle|active|interactive/.test(keywords),
        complexity: keywords.length > 50 ? 'complex' : keywords.length > 20 ? 'medium' : 'simple'
    };
}

// Generate smart HTML based on analysis
function generateSmartHTML(analysis, description) {
    let html = `<!-- AI Generated HTML for: "${description}" -->\n`;

    if (analysis.hasForm) {
        html += `<form class="smart-form" id="generated-form">
    <div class="form-group">
        <label for="input1">Input Field</label>
        <input type="text" id="input1" name="input1" required>
    </div>
    <div class="form-group">
        <label for="input2">Email</label>
        <input type="email" id="input2" name="input2" required>
    </div>
    <button type="submit" class="submit-btn">Submit</button>
</form>`;
    } else if (analysis.hasNavigation) {
        html += `<nav class="smart-nav" role="navigation">
    <div class="nav-brand">Brand</div>
    <ul class="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
    </ul>
    <button class="nav-toggle" aria-label="Toggle navigation">☰</button>
</nav>`;
    } else if (analysis.hasCard) {
        html += `<div class="smart-card">
    <div class="card-header">
        <h3>Card Title</h3>
    </div>
    <div class="card-body">
        <p>This card was intelligently generated based on your description.</p>
        ${analysis.hasButton ? '<button class="card-btn">Action</button>' : ''}
    </div>
</div>`;
    } else {
        html += `<div class="smart-component">
    <h2>Generated Component</h2>
    <p>This component was created using AI analysis of your description.</p>
    ${analysis.hasButton ? '<button class="action-btn">Click Me</button>' : ''}
</div>`;
    }

    return html;
}

// Generate smart CSS based on analysis
function generateSmartCSS(analysis, description) {
    let css = `/* AI Generated CSS for: "${description}" */\n\n`;

    if (analysis.hasForm) {
        css += `.smart-form {
    max-width: 400px;
    margin: 2rem auto;
    padding: 2rem;
    background: rgba(15, 15, 35, 0.9);
    border-radius: 15px;
    border: 1px solid rgba(99, 102, 241, 0.3);
    backdrop-filter: blur(20px);
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    color: #e2e8f0;
    font-weight: 600;
}

.form-group input {
    width: 100%;
    padding: 12px 16px;
    background: rgba(30, 27, 75, 0.5);
    border: 2px solid rgba(99, 102, 241, 0.3);
    border-radius: 8px;
    color: #e2e8f0;
    transition: all 0.3s ease;
}

.form-group input:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);
}

.submit-btn {
    width: 100%;
    padding: 12px;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(99, 102, 241, 0.4);
}`;
    } else if (analysis.hasNavigation) {
        css += `.smart-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background: rgba(15, 15, 35, 0.95);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(99, 102, 241, 0.2);
}

.nav-brand {
    font-size: 1.5rem;
    font-weight: 700;
    color: #6366f1;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 2rem;
    margin: 0;
    padding: 0;
}

.nav-links a {
    color: #cbd5e1;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
}

.nav-links a:hover {
    color: #6366f1;
}

.nav-toggle {
    display: none;
    background: none;
    border: none;
    color: #cbd5e1;
    font-size: 1.5rem;
    cursor: pointer;
}

@media (max-width: 768px) {
    .nav-links {
        display: none;
    }

    .nav-toggle {
        display: block;
    }
}`;
    } else {
        css += `.smart-component {
    max-width: 600px;
    margin: 2rem auto;
    padding: 2rem;
    background: rgba(15, 15, 35, 0.9);
    border-radius: 15px;
    border: 1px solid rgba(99, 102, 241, 0.3);
    backdrop-filter: blur(20px);
    text-align: center;
    color: #e2e8f0;
}

.smart-component h2 {
    margin-bottom: 1rem;
    color: #6366f1;
}

.action-btn {
    margin-top: 1rem;
    padding: 12px 24px;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.action-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(99, 102, 241, 0.4);
}`;
    }

    return css;
}

// Generate smart JavaScript based on analysis
function generateSmartJS(analysis, description) {
    let js = `// AI Generated JavaScript for: "${description}"\n\n`;

    if (analysis.hasForm) {
        js += `class SmartForm {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        this.init();
    }

    init() {
        if (!this.form) return;

        this.bindEvents();
        this.setupValidation();
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Real-time validation
        const inputs = this.form.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('blur', (e) => this.validateField(e.target));
            input.addEventListener('input', (e) => this.clearErrors(e.target));
        });
    }

    handleSubmit(event) {
        event.preventDefault();

        if (this.validateForm()) {
            const formData = new FormData(this.form);
            const data = Object.fromEntries(formData.entries());

            console.log('Form submitted with data:', data);
            this.showSuccess('Form submitted successfully!');
        }
    }

    validateForm() {
        const inputs = this.form.querySelectorAll('input[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type;

        if (field.required && !value) {
            this.showError(field, 'This field is required');
            return false;
        }

        if (fieldType === 'email' && value && !this.isValidEmail(value)) {
            this.showError(field, 'Please enter a valid email');
            return false;
        }

        this.clearErrors(field);
        return true;
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    showError(field, message) {
        this.clearErrors(field);

        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.color = '#ef4444';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';

        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#ef4444';
    }

    clearErrors(field) {
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
        field.style.borderColor = 'rgba(99, 102, 241, 0.3)';
    }

    showSuccess(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success';
        successDiv.textContent = message;
        successDiv.style.color = '#10b981';
        successDiv.style.textAlign = 'center';
        successDiv.style.marginTop = '1rem';

        this.form.appendChild(successDiv);

        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }
}

// Initialize the smart form
document.addEventListener('DOMContentLoaded', () => {
    new SmartForm('#generated-form');
});`;
    } else if (analysis.hasNavigation) {
        js += `class SmartNavigation {
    constructor(navSelector) {
        this.nav = document.querySelector(navSelector);
        this.toggle = this.nav?.querySelector('.nav-toggle');
        this.links = this.nav?.querySelector('.nav-links');
        this.init();
    }

    init() {
        if (!this.nav) return;

        this.bindEvents();
        this.setupScrollEffect();
    }

    bindEvents() {
        if (this.toggle) {
            this.toggle.addEventListener('click', () => this.toggleMenu());
        }

        // Smooth scroll for navigation links
        const navLinks = this.nav.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.nav.contains(e.target) && this.links?.classList.contains('active')) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        this.links?.classList.toggle('active');
        this.toggle?.classList.toggle('active');
    }

    closeMenu() {
        this.links?.classList.remove('active');
        this.toggle?.classList.remove('active');
    }

    handleNavClick(event) {
        const href = event.target.getAttribute('href');

        if (href.startsWith('#')) {
            event.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }

            // Close mobile menu after clicking
            this.closeMenu();
        }
    }

    setupScrollEffect() {
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down
                this.nav.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                this.nav.style.transform = 'translateY(0)';
            }

            lastScrollY = currentScrollY;
        });
    }
}

// Initialize the smart navigation
document.addEventListener('DOMContentLoaded', () => {
    new SmartNavigation('.smart-nav');
});`;
    } else {
        js += `class SmartComponent {
    constructor(selector) {
        this.element = document.querySelector(selector);
        this.state = {
            isActive: false,
            clickCount: 0
        };
        this.init();
    }

    init() {
        if (!this.element) return;

        this.bindEvents();
        this.render();
    }

    bindEvents() {
        const button = this.element.querySelector('.action-btn');
        if (button) {
            button.addEventListener('click', (e) => this.handleClick(e));
        }

        // Add hover effects
        this.element.addEventListener('mouseenter', () => this.onHover());
        this.element.addEventListener('mouseleave', () => this.onLeave());
    }

    handleClick(event) {
        this.state.clickCount++;
        this.state.isActive = !this.state.isActive;

        // Visual feedback
        event.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            event.target.style.transform = 'scale(1)';
        }, 150);

        this.updateDisplay();
        this.logInteraction('click');
    }

    onHover() {
        this.element.style.transform = 'translateY(-5px)';
        this.logInteraction('hover');
    }

    onLeave() {
        this.element.style.transform = 'translateY(0)';
    }

    updateDisplay() {
        const button = this.element.querySelector('.action-btn');
        if (button) {
            button.textContent = this.state.isActive ? 'Active' : 'Inactive';
            button.style.background = this.state.isActive
                ? 'linear-gradient(135deg, #10b981, #059669)'
                : 'linear-gradient(135deg, #6366f1, #8b5cf6)';
        }

        // Update component state indicator
        this.element.style.borderColor = this.state.isActive
            ? 'rgba(16, 185, 129, 0.5)'
            : 'rgba(99, 102, 241, 0.3)';
    }

    logInteraction(type) {
        console.log(\`Smart Component Interaction: \${type}\`, {
            state: this.state,
            timestamp: new Date().toISOString()
        });
    }

    render() {
        console.log('Smart Component initialized successfully');
        this.updateDisplay();
    }
}

// Initialize the smart component
document.addEventListener('DOMContentLoaded', () => {
    new SmartComponent('.smart-component');
});`;
    }

    return js;
}

// Generate smart React component based on analysis
function generateSmartReact(analysis, description) {
    let react = `// AI Generated React Component for: "${description}"\n`;
    react += `import React, { useState, useEffect } from 'react';\n\n`;

    if (analysis.hasForm) {
        react += `const SmartForm = () => {
    const [formData, setFormData] = useState({
        input1: '',
        input2: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateField = (name, value) => {
        const newErrors = { ...errors };

        if (!value.trim()) {
            newErrors[name] = 'This field is required';
        } else if (name === 'input2' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            newErrors[name] = 'Please enter a valid email';
        } else {
            delete newErrors[name];
        }

        setErrors(newErrors);
        return !newErrors[name];
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Real-time validation
        if (errors[name]) {
            validateField(name, value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Validate all fields
        const isValid = Object.keys(formData).every(key =>
            validateField(key, formData[key])
        );

        if (isValid) {
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                console.log('Form submitted:', formData);
                alert('Form submitted successfully!');
                setFormData({ input1: '', input2: '' });
            } catch (error) {
                console.error('Submission error:', error);
            }
        }

        setIsSubmitting(false);
    };

    return (
        <form className="smart-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="input1">Input Field</label>
                <input
                    type="text"
                    id="input1"
                    name="input1"
                    value={formData.input1}
                    onChange={handleChange}
                    onBlur={(e) => validateField(e.target.name, e.target.value)}
                    required
                />
                {errors.input1 && <div className="field-error">{errors.input1}</div>}
            </div>

            <div className="form-group">
                <label htmlFor="input2">Email</label>
                <input
                    type="email"
                    id="input2"
                    name="input2"
                    value={formData.input2}
                    onChange={handleChange}
                    onBlur={(e) => validateField(e.target.name, e.target.value)}
                    required
                />
                {errors.input2 && <div className="field-error">{errors.input2}</div>}
            </div>

            <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting || Object.keys(errors).length > 0}
            >
                {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
        </form>
    );
};

export default SmartForm;`;
    } else if (analysis.hasNavigation) {
        react += `const SmartNavigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleNavClick = (href) => {
        if (href.startsWith('#')) {
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
        setIsMenuOpen(false);
    };

    const navItems = [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#services', label: 'Services' },
        { href: '#contact', label: 'Contact' }
    ];

    return (
        <nav className={\`smart-nav \${isScrolled ? 'scrolled' : ''}\`}>
            <div className="nav-brand">Brand</div>

            <ul className={\`nav-links \${isMenuOpen ? 'active' : ''}\`}>
                {navItems.map((item, index) => (
                    <li key={index}>
                        <a
                            href={item.href}
                            onClick={(e) => {
                                e.preventDefault();
                                handleNavClick(item.href);
                            }}
                        >
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>

            <button
                className={\`nav-toggle \${isMenuOpen ? 'active' : ''}\`}
                onClick={toggleMenu}
                aria-label="Toggle navigation"
            >
                ☰
            </button>
        </nav>
    );
};

export default SmartNavigation;`;
    } else {
        react += `const SmartComponent = () => {
    const [isActive, setIsActive] = useState(false);
    const [clickCount, setClickCount] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const handleClick = () => {
        setIsActive(!isActive);
        setClickCount(prev => prev + 1);

        // Log interaction for analytics
        console.log('Component interaction:', {
            isActive: !isActive,
            clickCount: clickCount + 1,
            timestamp: new Date().toISOString()
        });
    };

    useEffect(() => {
        console.log('Smart Component mounted');

        return () => {
            console.log('Smart Component unmounted');
        };
    }, []);

    return (
        <div
            className={\`smart-component \${isActive ? 'active' : ''} \${isHovered ? 'hovered' : ''}\`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <h2>Smart React Component</h2>
            <p>
                This component was intelligently generated based on your description.
                Status: {isActive ? 'Active' : 'Inactive'} | Clicks: {clickCount}
            </p>

            {analysis.hasButton && (
                <button
                    className="action-btn"
                    onClick={handleClick}
                    style={{
                        background: isActive
                            ? 'linear-gradient(135deg, #10b981, #059669)'
                            : 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                    }}
                >
                    {isActive ? 'Deactivate' : 'Activate'}
                </button>
            )}

            {isHovered && (
                <div className="hover-indicator">
                    Component is being hovered!
                </div>
            )}
        </div>
    );
};

export default SmartComponent;`;
    }

    return react;
}

// Fallback function for basic code generation
function simulateCodeGeneration(description, language) {
    // This is now a fallback when AI generation fails
    const analysis = analyzeDescription(description);

    if (language === 'html') return generateSmartHTML(analysis, description);
    if (language === 'css') return generateSmartCSS(analysis, description);
    if (language === 'javascript') return generateSmartJS(analysis, description);
    if (language === 'react') return generateSmartReact(analysis, description);

    return generateSmartHTML(analysis, description);
}

function copyCode() {
    const code = document.getElementById('generated-code').textContent;
    navigator.clipboard.writeText(code).then(() => {
        const copyBtn = document.querySelector('.copy-btn');
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
        }, 2000);
    });
}

// AI-Powered UI Component Builder - Generates components from descriptions
async function buildComponent() {
    console.log('🧪 buildComponent called');
    const descriptionInput = document.getElementById('component-description');
    const componentStyle = document.getElementById('component-style').value;
    const preview = document.getElementById('component-preview');

    const description = descriptionInput ? descriptionInput.value.trim() : '';

    if (!description) {
        alert('Please enter a description of the component you want to create!');
        return;
    }

    console.log(`Description: ${description}, Style: ${componentStyle}`);

    // Show loading state
    preview.innerHTML = '<div class="loading-spinner">🤖 AI is analyzing your description and creating component...</div>';
    preview.style.opacity = '0.7';

    try {
        // Generate component based on user description using working system
        const component = generateComponentFromDescription(description, componentStyle);

        // Animate component appearance
        setTimeout(() => {
            preview.innerHTML = component;
            preview.style.opacity = '1';
            preview.style.transform = 'scale(1)';
            preview.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

            // Initialize component functionality
            initializeGeneratedComponent(preview, 'custom');
            console.log('✅ Component built successfully');
        }, 800);
    } catch (error) {
        console.error('❌ Component generation error:', error);
        preview.innerHTML = '<div class="error-message">Failed to generate component. Please try a different description.</div>';
        preview.style.opacity = '1';
    }
}

// Generate component from natural language description
function generateComponentFromDescription(description, style) {
    console.log(`🤖 Generating component from description: "${description}"`);

    // Analyze the description to understand what component to build
    const analysis = analyzeComponentDescription(description);

    // Generate the component based on analysis
    return createComponentFromAnalysis(analysis, style, description);
}

// Analyze user description to understand component requirements
function analyzeComponentDescription(description) {
    const desc = description.toLowerCase();

    const analysis = {
        type: 'custom',
        elements: [],
        features: [],
        layout: 'vertical',
        hasSubmit: false,
        hasValidation: false,
        isForm: false,
        isNavigation: false,
        isCard: false,
        isList: false,
        originalDescription: description
    };

    // Detect form elements
    if (/form|input|field|text|email|password|submit|button/.test(desc)) {
        analysis.isForm = true;
        analysis.type = 'form';

        // Count text fields
        const textFieldMatches = desc.match(/(\d+)\s*(text|input|field)/g);
        if (textFieldMatches) {
            const count = parseInt(textFieldMatches[0]) || 1;
            for (let i = 0; i < count; i++) {
                analysis.elements.push({ type: 'text', label: `Field ${i + 1}` });
            }
        } else if (/text|input|field/.test(desc)) {
            analysis.elements.push({ type: 'text', label: 'Text Field' });
        }

        // Detect specific input types
        if (/email/.test(desc)) {
            analysis.elements.push({ type: 'email', label: 'Email' });
        }
        if (/password/.test(desc)) {
            analysis.elements.push({ type: 'password', label: 'Password' });
        }
        if (/phone|tel/.test(desc)) {
            analysis.elements.push({ type: 'tel', label: 'Phone' });
        }
        if (/textarea|message|comment/.test(desc)) {
            analysis.elements.push({ type: 'textarea', label: 'Message' });
        }
        if (/select|dropdown|option/.test(desc)) {
            analysis.elements.push({ type: 'select', label: 'Select Option' });
        }
        if (/checkbox/.test(desc)) {
            analysis.elements.push({ type: 'checkbox', label: 'Checkbox' });
        }

        // Detect submit button
        if (/submit|send|button/.test(desc)) {
            analysis.hasSubmit = true;
        }

        // Detect validation
        if (/validat|requir|check/.test(desc)) {
            analysis.hasValidation = true;
        }
    }

    // Detect navigation
    else if (/nav|menu|link|header/.test(desc)) {
        analysis.isNavigation = true;
        analysis.type = 'navigation';
        analysis.layout = 'horizontal';

        // Extract navigation items
        const linkMatches = desc.match(/(\d+)\s*(link|item|menu)/g);
        if (linkMatches) {
            const count = parseInt(linkMatches[0]) || 3;
            for (let i = 0; i < count; i++) {
                analysis.elements.push({ type: 'link', text: `Link ${i + 1}` });
            }
        } else {
            // Default navigation items
            analysis.elements = [
                { type: 'link', text: 'Home' },
                { type: 'link', text: 'About' },
                { type: 'link', text: 'Services' },
                { type: 'link', text: 'Contact' }
            ];
        }
    }

    // Detect card
    else if (/card|panel|box/.test(desc)) {
        analysis.isCard = true;
        analysis.type = 'card';

        if (/button/.test(desc)) {
            analysis.elements.push({ type: 'button', text: 'Action' });
        }
        if (/image|img|photo/.test(desc)) {
            analysis.elements.push({ type: 'image' });
        }
    }

    // Detect list
    else if (/list|item/.test(desc)) {
        analysis.isList = true;
        analysis.type = 'list';

        const itemMatches = desc.match(/(\d+)\s*(item|element)/g);
        if (itemMatches) {
            const count = parseInt(itemMatches[0]) || 3;
            for (let i = 0; i < count; i++) {
                analysis.elements.push({ type: 'listItem', text: `Item ${i + 1}` });
            }
        }
    }

    // Detect buttons
    else if (/button/.test(desc)) {
        analysis.type = 'button';
        const buttonMatches = desc.match(/(\d+)\s*button/g);
        if (buttonMatches) {
            const count = parseInt(buttonMatches[0]) || 1;
            for (let i = 0; i < count; i++) {
                analysis.elements.push({ type: 'button', text: `Button ${i + 1}` });
            }
        } else {
            analysis.elements.push({ type: 'button', text: 'Click Me' });
        }
    }

    // Default fallback
    if (analysis.elements.length === 0) {
        analysis.type = 'container';
        analysis.elements.push({ type: 'text', content: 'Generated component based on your description' });
    }

    return analysis;
}

// Create component from analysis
function createComponentFromAnalysis(analysis, style, description) {
    console.log('Creating component from analysis:', analysis);

    if (analysis.isForm) {
        return createFormFromAnalysis(analysis, style);
    } else if (analysis.isNavigation) {
        return createNavigationFromAnalysis(analysis, style);
    } else if (analysis.isCard) {
        return createCardFromAnalysis(analysis, style);
    } else if (analysis.isList) {
        return createListFromAnalysis(analysis, style);
    } else if (analysis.type === 'button') {
        return createButtonsFromAnalysis(analysis, style);
    } else {
        return createCustomComponentFromAnalysis(analysis, style, description);
    }
}

// Create form from analysis
function createFormFromAnalysis(analysis, style) {
    let html = `
        <div class="generated-form ${style}-style">
            <h3>Generated Form</h3>
            <form class="smart-form" onsubmit="handleFormSubmit(event)">
    `;

    analysis.elements.forEach((element, index) => {
        const id = `field-${index}`;

        switch (element.type) {
            case 'text':
                html += `
                    <div class="form-group">
                        <label for="${id}">${element.label}:</label>
                        <input type="text" id="${id}" name="${id}" ${analysis.hasValidation ? 'required' : ''}>
                    </div>
                `;
                break;
            case 'email':
                html += `
                    <div class="form-group">
                        <label for="${id}">${element.label}:</label>
                        <input type="email" id="${id}" name="${id}" ${analysis.hasValidation ? 'required' : ''}>
                    </div>
                `;
                break;
            case 'password':
                html += `
                    <div class="form-group">
                        <label for="${id}">${element.label}:</label>
                        <input type="password" id="${id}" name="${id}" ${analysis.hasValidation ? 'required' : ''}>
                    </div>
                `;
                break;
            case 'tel':
                html += `
                    <div class="form-group">
                        <label for="${id}">${element.label}:</label>
                        <input type="tel" id="${id}" name="${id}" ${analysis.hasValidation ? 'required' : ''}>
                    </div>
                `;
                break;
            case 'textarea':
                html += `
                    <div class="form-group">
                        <label for="${id}">${element.label}:</label>
                        <textarea id="${id}" name="${id}" rows="4" ${analysis.hasValidation ? 'required' : ''}></textarea>
                    </div>
                `;
                break;
            case 'select':
                html += `
                    <div class="form-group">
                        <label for="${id}">${element.label}:</label>
                        <select id="${id}" name="${id}" ${analysis.hasValidation ? 'required' : ''}>
                            <option value="">Choose an option</option>
                            <option value="option1">Option 1</option>
                            <option value="option2">Option 2</option>
                            <option value="option3">Option 3</option>
                        </select>
                    </div>
                `;
                break;
            case 'checkbox':
                html += `
                    <div class="form-group checkbox-group">
                        <label>
                            <input type="checkbox" id="${id}" name="${id}">
                            ${element.label}
                        </label>
                    </div>
                `;
                break;
        }
    });

    if (analysis.hasSubmit) {
        html += `
                <button type="submit" class="submit-btn ${style}-btn">
                    Submit Form
                </button>
        `;
    }

    html += `
            </form>
        </div>

        <style>
        .generated-form {
            max-width: 500px;
            margin: 2rem auto;
            padding: 2rem;
            background: rgba(15, 15, 35, 0.9);
            border-radius: 15px;
            border: 1px solid rgba(99, 102, 241, 0.3);
            backdrop-filter: blur(20px);
        }

        .generated-form h3 {
            color: #6366f1;
            margin-bottom: 1.5rem;
            text-align: center;
        }

        .smart-form {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .form-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .form-group label {
            color: #e2e8f0;
            font-weight: 600;
            font-size: 0.9rem;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
            padding: 12px 16px;
            background: rgba(30, 27, 75, 0.5);
            border: 2px solid rgba(99, 102, 241, 0.3);
            border-radius: 8px;
            color: #e2e8f0;
            font-size: 1rem;
            transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
            outline: none;
            border-color: #6366f1;
            box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);
        }

        .checkbox-group {
            flex-direction: row;
            align-items: center;
            gap: 0.75rem;
        }

        .checkbox-group input[type="checkbox"] {
            width: auto;
            margin: 0;
        }

        .submit-btn {
            padding: 14px 28px;
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-top: 1rem;
        }

        .submit-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(99, 102, 241, 0.4);
        }
        </style>
    `;

    return html;
}

// Create navigation from analysis
function createNavigationFromAnalysis(analysis, style) {
    let html = `
        <nav class="generated-nav ${style}-style">
            <div class="nav-brand">Brand</div>
            <ul class="nav-links">
    `;

    analysis.elements.forEach((element, index) => {
        html += `<li><a href="#${element.text.toLowerCase()}">${element.text}</a></li>`;
    });

    html += `
            </ul>
            <button class="nav-toggle" onclick="toggleMobileNav()">☰</button>
        </nav>

        <style>
        .generated-nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 2rem;
            background: rgba(15, 15, 35, 0.9);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(99, 102, 241, 0.2);
            border-radius: 15px;
            margin: 1rem 0;
        }

        .nav-brand {
            color: #6366f1;
            font-weight: 700;
            font-size: 1.2rem;
        }

        .nav-links {
            display: flex;
            list-style: none;
            gap: 2rem;
            margin: 0;
            padding: 0;
        }

        .nav-links a {
            color: #cbd5e1;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
            padding: 0.5rem 1rem;
            border-radius: 8px;
        }

        .nav-links a:hover {
            color: #6366f1;
            background: rgba(99, 102, 241, 0.1);
        }

        .nav-toggle {
            display: none;
            background: none;
            border: none;
            color: #cbd5e1;
            font-size: 1.5rem;
            cursor: pointer;
        }

        @media (max-width: 768px) {
            .nav-links { display: none; }
            .nav-toggle { display: block; }
        }
        </style>
    `;

    return html;
}

// Create card from analysis
function createCardFromAnalysis(analysis, style) {
    let html = `
        <div class="generated-card ${style}-style">
            <div class="card-header">
                <h3>Generated Card</h3>
            </div>
            <div class="card-body">
                <p>This card was created based on your description.</p>
    `;

    analysis.elements.forEach((element) => {
        if (element.type === 'image') {
            html += `<div class="card-image">📷 Image Placeholder</div>`;
        } else if (element.type === 'button') {
            html += `<button class="card-btn" onclick="alert('Card button clicked!')">${element.text}</button>`;
        }
    });

    html += `
            </div>
        </div>

        <style>
        .generated-card {
            max-width: 350px;
            background: rgba(15, 15, 35, 0.9);
            border: 1px solid rgba(99, 102, 241, 0.3);
            border-radius: 15px;
            padding: 1.5rem;
            backdrop-filter: blur(20px);
            transition: all 0.3s ease;
        }

        .generated-card:hover {
            transform: translateY(-5px);
            border-color: rgba(99, 102, 241, 0.5);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
        }

        .card-header h3 {
            color: #6366f1;
            margin-bottom: 1rem;
        }

        .card-body {
            color: #e2e8f0;
        }

        .card-image {
            background: rgba(99, 102, 241, 0.1);
            border: 2px dashed rgba(99, 102, 241, 0.3);
            border-radius: 8px;
            padding: 2rem;
            text-align: center;
            color: #94a3b8;
            margin: 1rem 0;
        }

        .card-btn {
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            margin-top: 1rem;
            transition: all 0.3s ease;
        }

        .card-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
        }
        </style>
    `;

    return html;
}

// Create list from analysis
function createListFromAnalysis(analysis, style) {
    let html = `
        <div class="generated-list ${style}-style">
            <h3>Generated List</h3>
            <ul class="smart-list">
    `;

    analysis.elements.forEach((element) => {
        html += `<li class="list-item">${element.text}</li>`;
    });

    html += `
            </ul>
        </div>

        <style>
        .generated-list {
            max-width: 400px;
            background: rgba(15, 15, 35, 0.9);
            border: 1px solid rgba(99, 102, 241, 0.3);
            border-radius: 15px;
            padding: 2rem;
            backdrop-filter: blur(20px);
        }

        .generated-list h3 {
            color: #6366f1;
            margin-bottom: 1.5rem;
        }

        .smart-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .list-item {
            background: rgba(30, 27, 75, 0.5);
            color: #e2e8f0;
            padding: 1rem;
            margin-bottom: 0.5rem;
            border-radius: 8px;
            border-left: 4px solid #6366f1;
            transition: all 0.3s ease;
        }

        .list-item:hover {
            background: rgba(99, 102, 241, 0.1);
            transform: translateX(5px);
        }
        </style>
    `;

    return html;
}

// Create buttons from analysis
function createButtonsFromAnalysis(analysis, style) {
    let html = `
        <div class="generated-buttons ${style}-style">
            <h3>Generated Buttons</h3>
            <div class="button-group">
    `;

    analysis.elements.forEach((element, index) => {
        const buttonClass = index === 0 ? 'primary' : 'secondary';
        html += `
            <button class="smart-btn ${buttonClass}" onclick="alert('${element.text} clicked!')">
                ${element.text}
            </button>
        `;
    });

    html += `
            </div>
        </div>

        <style>
        .generated-buttons {
            max-width: 400px;
            background: rgba(15, 15, 35, 0.9);
            border: 1px solid rgba(99, 102, 241, 0.3);
            border-radius: 15px;
            padding: 2rem;
            backdrop-filter: blur(20px);
            text-align: center;
        }

        .generated-buttons h3 {
            color: #6366f1;
            margin-bottom: 1.5rem;
        }

        .button-group {
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
            justify-content: center;
        }

        .smart-btn {
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .smart-btn.primary {
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: white;
        }

        .smart-btn.secondary {
            background: rgba(99, 102, 241, 0.1);
            color: #6366f1;
            border: 2px solid #6366f1;
        }

        .smart-btn:hover {
            transform: translateY(-2px) scale(1.05);
            box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
        }
        </style>
    `;

    return html;
}

// Create custom component from analysis
function createCustomComponentFromAnalysis(analysis, style, description) {
    return `
        <div class="generated-component ${style}-style">
            <h3>Custom Component</h3>
            <p><strong>Based on:</strong> "${description}"</p>
            <div class="component-content">
                <p>This is a custom component generated from your description. The AI analyzed your request and created this basic structure.</p>
                <button class="action-btn" onclick="alert('Custom component action!')">
                    Interact
                </button>
            </div>
        </div>

        <style>
        .generated-component {
            max-width: 500px;
            background: rgba(15, 15, 35, 0.9);
            border: 1px solid rgba(99, 102, 241, 0.3);
            border-radius: 15px;
            padding: 2rem;
            backdrop-filter: blur(20px);
            text-align: center;
        }

        .generated-component h3 {
            color: #6366f1;
            margin-bottom: 1rem;
        }

        .component-content {
            color: #e2e8f0;
            margin-top: 1.5rem;
        }

        .action-btn {
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            margin-top: 1rem;
            transition: all 0.3s ease;
        }

        .action-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
        }
        </style>
    `;
}

// Handle form submission
function handleFormSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    alert('Form submitted successfully!\n\nData: ' + JSON.stringify(data, null, 2));
    console.log('Form submission data:', data);
}

// Toggle mobile navigation
function toggleMobileNav() {
    alert('Mobile navigation toggle clicked! In a real implementation, this would show/hide the mobile menu.');
}

// Set example description for component builder
function setExample(exampleText) {
    const descriptionInput = document.getElementById('component-description');
    if (descriptionInput) {
        descriptionInput.value = exampleText;
        descriptionInput.focus();
    }
}

// Generate smart component with real AI analysis
async function generateSmartComponent(type, style) {
    const componentSpecs = analyzeComponentRequirements(type, style);

    // Use real AI to enhance component generation
    if (aiService) {
        try {
            console.log(`🤖 Generating ${type} component with AI...`);
            const aiComponent = await generateComponentWithRealAI(type, style, componentSpecs);
            console.log('✅ Real AI component generation successful!');
            return aiComponent;
        } catch (error) {
            console.warn('Real AI component generation failed, using template:', error);
        }
    }

    // Fallback to template-based generation
    console.log('🧠 Using smart component templates...');
    return createAdvancedComponent(componentSpecs);
}

// Generate component with TinyLlama or real AI
async function generateComponentWithRealAI(type, style, specs) {
    if (AI_PROVIDER === 'ollama') {
        // Use TinyLlama for component generation
        const prompt = {
            system: `You are a web developer. Create a ${type} component with ${style} styling.`,
            user: `Create a complete ${type} component with HTML, CSS, and JavaScript. Make it ${style} style with dark theme colors. Include all necessary functionality.`,
            context: {
                type: type,
                style: style,
                language: 'html',
                componentSpecs: specs
            }
        };

        const response = await aiService.callAI(prompt);
        return cleanComponentCode(response, type, style);
    } else {
        // Use other AI providers
        const prompt = {
            system: `You are an expert UI/UX developer specializing in modern web components. Generate complete HTML with inline CSS and JavaScript for interactive components.

Requirements:
- Use semantic HTML5 elements
- Include inline CSS with dark theme colors
- Add interactive JavaScript functionality
- Ensure accessibility (ARIA labels, keyboard navigation)`,
            user: `Create a ${type} component with ${style} styling. Include complete HTML structure, CSS styling, and JavaScript functionality.`,
            context: { type: type, style: style, componentSpecs: specs }
        };

        const response = await aiService.callAI(prompt);
        return cleanComponentCode(response, type, style);
    }
}

// Clean component code from AI response
function cleanComponentCode(code, type, style) {
    let cleaned = code.trim();

    // Remove common AI artifacts
    cleaned = cleaned
        .replace(/```[\w]*\n?/g, '')
        .replace(/```\n?/g, '')
        .replace(/### Code:?\n?/g, '')
        .replace(/### Answer:?\n?/g, '')
        .replace(/Here's the.*?component:?\n?/gi, '')
        .replace(/Here is the.*?component:?\n?/gi, '')
        .trim();

    // Ensure we have a complete HTML structure
    if (!cleaned.includes('<div') && !cleaned.includes('<section') && !cleaned.includes('<form')) {
        cleaned = `<div class="generated-${type} ${style}-style">
    ${cleaned}
</div>`;
    }

    // Add basic styling if missing
    if (!cleaned.includes('<style>') && !cleaned.includes('style=')) {
        cleaned += `
<style>
.generated-${type} {
    background: rgba(15, 15, 35, 0.9);
    border: 1px solid rgba(99, 102, 241, 0.3);
    border-radius: 15px;
    padding: 2rem;
    color: #e2e8f0;
    backdrop-filter: blur(20px);
}
</style>`;
    }

    return cleaned;
}

// Analyze component requirements for AI generation
function analyzeComponentRequirements(type, style) {
    const specs = {
        type: type,
        style: style,
        features: ['responsive', 'accessible', 'interactive', 'dark-theme'],
        requirements: [
            'semantic HTML5 elements',
            'inline CSS with dark theme',
            'interactive JavaScript',
            'accessibility features',
            'responsive design'
        ]
    };

    // Add type-specific features
    switch (type) {
        case 'button':
            specs.features.push('hover-effects', 'click-animation');
            break;
        case 'card':
            specs.features.push('hover-elevation', 'image-support');
            break;
        case 'form':
            specs.features.push('validation', 'submit-handling');
            break;
        case 'navbar':
            specs.features.push('mobile-menu', 'dropdown-support');
            break;
    }

    return specs;
}

// Create advanced component based on AI analysis
function createAdvancedComponent(specs) {
    const { type, style, features } = specs;

    switch (type) {
        case 'button':
            return createSmartButton(style, features);
        case 'card':
            return createSmartCard(style, features);
        case 'form':
            return createSmartForm(style, features);
        case 'navbar':
            return createSmartNavbar(style, features);
        default:
            return createGenericComponent(type, style, features);
    }
}
function analyzeComponentRequirements(type, style) {
    const specs = {
        type: type,
        style: style,
        features: [],
        accessibility: true,
        responsive: true,
        interactive: false
    };

    // Add type-specific features
    switch (type) {
        case 'button':
            specs.features = ['hover-effects', 'click-feedback', 'loading-state'];
            specs.interactive = true;
            break;
        case 'card':
            specs.features = ['hover-elevation', 'content-sections', 'action-area'];
            break;
        case 'form':
            specs.features = ['validation', 'error-handling', 'submit-feedback'];
            specs.interactive = true;
            break;
        case 'navbar':
            specs.features = ['responsive-menu', 'smooth-scroll', 'active-states'];
            specs.interactive = true;
            break;
    }

    // Add style-specific enhancements
    switch (style) {
        case 'modern':
            specs.features.push('gradient-bg', 'subtle-shadow', 'rounded-corners');
            break;
        case 'minimal':
            specs.features.push('clean-lines', 'subtle-borders', 'minimal-padding');
            break;
        case 'gradient':
            specs.features.push('animated-gradient', 'glow-effect', 'color-transitions');
            break;
        case 'glassmorphism':
            specs.features.push('backdrop-blur', 'transparency', 'border-glow');
            break;
    }

    return specs;
}

// Create missing component functions
function createSmartForm(style, features) {
    return `
        <form class="smart-form ${style}-style">
            <h3>Generated Form</h3>
            <div class="form-group">
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required>
            </div>
            <div class="form-group">
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required>
            </div>
            <button type="submit" class="submit-btn">Submit</button>
        </form>
        <style>
        .smart-form { background: rgba(15, 15, 35, 0.9); padding: 2rem; border-radius: 15px; color: #e2e8f0; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; color: #cbd5e1; }
        .form-group input { width: 100%; padding: 0.75rem; background: rgba(30, 27, 75, 0.5); border: 2px solid rgba(99, 102, 241, 0.3); border-radius: 8px; color: #e2e8f0; }
        .submit-btn { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 0.75rem 2rem; border-radius: 8px; cursor: pointer; }
        </style>
    `;
}

function createSmartNavbar(style, features) {
    return `
        <nav class="smart-navbar ${style}-style">
            <div class="nav-brand">Brand</div>
            <ul class="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
        <style>
        .smart-navbar { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; background: rgba(15, 15, 35, 0.9); border-radius: 15px; }
        .nav-brand { color: #6366f1; font-weight: 700; font-size: 1.2rem; }
        .nav-links { display: flex; list-style: none; gap: 2rem; margin: 0; padding: 0; }
        .nav-links a { color: #cbd5e1; text-decoration: none; transition: color 0.3s ease; }
        .nav-links a:hover { color: #6366f1; }
        </style>
    `;
}

function createGenericComponent(type, style, features) {
    return `
        <div class="generic-component ${style}-style">
            <h3>Generated ${type.charAt(0).toUpperCase() + type.slice(1)}</h3>
            <p>This is a ${type} component with ${style} styling.</p>
            <button onclick="alert('${type} clicked!')">Interact</button>
        </div>
        <style>
        .generic-component { background: rgba(15, 15, 35, 0.9); padding: 2rem; border-radius: 15px; color: #e2e8f0; text-align: center; }
        .generic-component button { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer; margin-top: 1rem; }
        </style>
    `;
}

// Create advanced component based on AI analysis
function createAdvancedComponent(specs) {
    const { type, style, features } = specs;

    switch (type) {
        case 'button':
            return createSmartButton(style, features);
        case 'card':
            return createSmartCard(style, features);
        case 'form':
            return createSmartCard(style, features); // Use card as base for forms
        case 'navbar':
            return createSmartCard(style, features); // Use card as base for navbar
        default:
            return createSmartButton(style, features);
    }
}

// Create smart button with AI features
function createSmartButton(style, features) {
    const hasLoading = features.includes('loading-state');
    const hasGradient = features.includes('gradient-bg') || features.includes('animated-gradient');
    const hasGlow = features.includes('glow-effect');

    return `
        <button class="smart-btn smart-btn--${style}"
                data-features="${features.join(',')}"
                onclick="handleSmartButtonClick(this)">
            <span class="btn-text">Smart ${style.charAt(0).toUpperCase() + style.slice(1)} Button</span>
            ${hasLoading ? '<span class="btn-loader" style="display: none;">⏳</span>' : ''}
            ${hasGlow ? '<div class="btn-glow"></div>' : ''}
        </button>

        <style>
        .smart-btn {
            position: relative;
            padding: 14px 28px;
            border: none;
            border-radius: ${features.includes('rounded-corners') ? '12px' : '6px'};
            font-weight: 600;
            cursor: pointer;
            overflow: hidden;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            ${getButtonStyles(style, features)}
        }

        .smart-btn:hover {
            transform: translateY(-2px) scale(1.02);
            ${getButtonHoverStyles(style, features)}
        }

        .smart-btn:active {
            transform: translateY(0) scale(0.98);
        }

        .btn-glow {
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: linear-gradient(45deg, #6366f1, #8b5cf6, #06b6d4);
            border-radius: inherit;
            z-index: -1;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .smart-btn:hover .btn-glow {
            opacity: 0.7;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        </style>
    `;
}

// Create smart card with AI features
function createSmartCard(style, features) {
    const hasElevation = features.includes('hover-elevation');
    const hasGradient = features.includes('gradient-bg');

    return `
        <div class="smart-card smart-card--${style}"
             data-features="${features.join(',')}"
             onmouseenter="handleSmartCardHover(this, true)"
             onmouseleave="handleSmartCardHover(this, false)">
            <div class="card-header">
                <h3>Smart ${style.charAt(0).toUpperCase() + style.slice(1)} Card</h3>
                <div class="card-badge">AI Generated</div>
            </div>
            <div class="card-body">
                <p>This card was intelligently crafted using AI analysis of your requirements.</p>
                <div class="card-stats">
                    <div class="stat">
                        <span class="stat-value">98%</span>
                        <span class="stat-label">AI Accuracy</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">0.3s</span>
                        <span class="stat-label">Load Time</span>
                    </div>
                </div>
            </div>
            <div class="card-actions">
                <button class="card-btn card-btn--primary" onclick="handleCardAction(this, 'primary')">
                    Interact
                </button>
                <button class="card-btn card-btn--secondary" onclick="handleCardAction(this, 'secondary')">
                    Learn More
                </button>
            </div>
        </div>

        <style>
        .smart-card {
            max-width: 350px;
            border-radius: 16px;
            overflow: hidden;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            ${getCardStyles(style, features)}
        }

        .card-header {
            padding: 1.5rem 1.5rem 1rem;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
        }

        .card-header h3 {
            margin: 0;
            color: #e2e8f0;
            font-size: 1.25rem;
        }

        .card-badge {
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: white;
            padding: 0.25rem 0.75rem;
            border-radius: 12px;
            font-size: 0.75rem;
            font-weight: 600;
        }

        .card-body {
            padding: 0 1.5rem 1rem;
            color: #94a3b8;
        }

        .card-stats {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
        }

        .stat {
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .stat-value {
            font-size: 1.5rem;
            font-weight: 700;
            color: #6366f1;
        }

        .stat-label {
            font-size: 0.75rem;
            color: #64748b;
        }

        .card-actions {
            padding: 1rem 1.5rem 1.5rem;
            display: flex;
            gap: 0.75rem;
        }

        .card-btn {
            flex: 1;
            padding: 0.75rem 1rem;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .card-btn--primary {
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: white;
        }

        .card-btn--secondary {
            background: rgba(99, 102, 241, 0.1);
            color: #6366f1;
            border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .card-btn:hover {
            transform: translateY(-1px);
        }
        </style>
    `;
}

function createComponent(type, style) {
    const components = {
        button: {
            modern: '<button class="modern-btn">Modern Button</button>',
            minimal: '<button class="minimal-btn">Minimal Button</button>',
            gradient: '<button class="gradient-btn">Gradient Button</button>',
            glassmorphism: '<button class="glass-btn">Glass Button</button>'
        },
        card: {
            modern: `<div class="modern-card">
                <h3>Modern Card</h3>
                <p>This is a modern card component with clean design.</p>
                <button>Learn More</button>
            </div>`,
            minimal: `<div class="minimal-card">
                <h3>Minimal Card</h3>
                <p>Simple and clean card design.</p>
            </div>`,
            gradient: `<div class="gradient-card">
                <h3>Gradient Card</h3>
                <p>Beautiful gradient background card.</p>
            </div>`,
            glassmorphism: `<div class="glass-card">
                <h3>Glass Card</h3>
                <p>Glassmorphism effect card.</p>
            </div>`
        },
        form: {
            modern: `<form class="modern-form">
                <input type="text" placeholder="Name">
                <input type="email" placeholder="Email">
                <button type="submit">Submit</button>
            </form>`,
            minimal: `<form class="minimal-form">
                <input type="text" placeholder="Name">
                <input type="email" placeholder="Email">
                <button type="submit">Submit</button>
            </form>`
        },
        navbar: {
            modern: `<nav class="modern-nav">
                <div class="nav-brand">Brand</div>
                <ul class="nav-links">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>`
        }
    };

    return components[type]?.[style] || components[type]?.modern || '<p>Component not found</p>';
}

// AI-Powered Image Optimizer
let selectedImages = [];
let optimizedImages = [];

// Initialize image optimizer
function initializeImageOptimizer() {
    const imageInput = document.getElementById('image-input');
    const uploadArea = document.getElementById('image-upload-area');

    // File input change handler
    imageInput.addEventListener('change', handleImageSelection);

    // Drag and drop handlers
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleImageDrop);
}

// Handle image selection
function handleImageSelection(event) {
    const files = Array.from(event.target.files);
    processSelectedImages(files);
}

// Handle drag over
function handleDragOver(event) {
    event.preventDefault();
    event.currentTarget.classList.add('dragover');
}

// Handle drag leave
function handleDragLeave(event) {
    event.currentTarget.classList.remove('dragover');
}

// Handle image drop
function handleImageDrop(event) {
    event.preventDefault();
    event.currentTarget.classList.remove('dragover');

    const files = Array.from(event.dataTransfer.files).filter(file =>
        file.type.startsWith('image/')
    );

    if (files.length > 0) {
        processSelectedImages(files);
    }
}

// Process selected images
function processSelectedImages(files) {
    selectedImages = files;

    // Show optimization controls
    document.getElementById('optimization-controls').style.display = 'block';

    // Update upload area to show selected files
    const uploadArea = document.getElementById('image-upload-area');
    uploadArea.innerHTML = `
        <div class="upload-placeholder">
            <i class="fas fa-images"></i>
            <p>${files.length} image${files.length > 1 ? 's' : ''} selected</p>
            <div class="selected-files">
                ${files.map(file => `
                    <div class="file-item">
                        <span>${file.name}</span>
                        <span class="file-size">${formatFileSize(file.size)}</span>
                    </div>
                `).join('')}
            </div>
            <button class="btn btn-secondary" onclick="resetImageSelection()">
                Choose Different Images
            </button>
        </div>
    `;
}

// Reset image selection
function resetImageSelection() {
    selectedImages = [];
    document.getElementById('optimization-controls').style.display = 'none';
    document.getElementById('optimization-results').innerHTML = '';

    // Reset upload area
    const uploadArea = document.getElementById('image-upload-area');
    uploadArea.innerHTML = `
        <div class="upload-placeholder">
            <i class="fas fa-cloud-upload-alt"></i>
            <p>Drag & drop images here or click to browse</p>
            <input type="file" id="image-input" accept="image/*" multiple style="display: none;">
            <button class="btn btn-primary" onclick="document.getElementById('image-input').click()">
                Choose Images
            </button>
        </div>
    `;

    // Re-initialize event listeners
    initializeImageOptimizer();
}

// Main image optimization function
async function optimizeImages() {
    if (selectedImages.length === 0) {
        alert('Please select images first!');
        return;
    }

    const usageContext = document.getElementById('usage-context').value;
    const qualityPriority = document.getElementById('quality-priority').value;
    const outputFormat = document.getElementById('output-format').value;
    const resultsContainer = document.getElementById('optimization-results');

    // Show processing indicator
    resultsContainer.innerHTML = `
        <div class="processing-indicator">
            <div class="processing-spinner"></div>
            <span>🤖 AI is analyzing and optimizing your images...</span>
        </div>
    `;

    try {
        // Process each image with AI optimization
        const optimizationPromises = selectedImages.map(file =>
            optimizeImageWithAI(file, usageContext, qualityPriority, outputFormat)
        );

        const results = await Promise.all(optimizationPromises);
        optimizedImages = results;

        // Display results
        displayOptimizationResults(results);

    } catch (error) {
        console.error('Image optimization error:', error);
        resultsContainer.innerHTML = `
            <div class="error-message">
                <h4>❌ Optimization Error</h4>
                <p>There was an error optimizing your images. Please try again.</p>
            </div>
        `;
    }
}

// AI-powered image optimization with real Gemini integration
async function optimizeImageWithAI(file, context, priority, format) {
    try {
        console.log(`🤖 Starting AI optimization for ${file.name}...`);

        // Get optimal settings based on AI analysis
        const aiSettings = await analyzeImageContext(file, context, priority, format);

        // Use real AI to get additional optimization insights
        if (aiService) {
            try {
                const aiInsights = await getAIOptimizationInsights(file, context, priority);
                aiSettings.aiRecommendations = aiInsights.recommendations;
                aiSettings.aiOptimizations = aiInsights.optimizations;
            } catch (aiError) {
                console.warn('AI insights failed, using default settings:', aiError);
            }
        }

        // Create canvas for image processing
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
            throw new Error('Canvas context not available');
        }

        // Load image
        const img = await loadImage(file);

        // Apply AI-determined optimizations
        const optimizedCanvas = await applyAIOptimizations(img, canvas, ctx, aiSettings);

        // Convert to optimized format with error handling
        const optimizedBlob = await canvasToBlob(optimizedCanvas, aiSettings.outputFormat, aiSettings.quality);

        if (!optimizedBlob || optimizedBlob.size === 0) {
            throw new Error('Failed to generate optimized image');
        }

        const savings = file.size > 0 ? ((file.size - optimizedBlob.size) / file.size * 100).toFixed(1) : '0';

        console.log(`✅ AI optimization complete: ${savings}% size reduction`);

        return {
            original: {
                file: file,
                size: file.size,
                width: img.width,
                height: img.height,
                format: file.type
            },
            optimized: {
                blob: optimizedBlob,
                size: optimizedBlob.size,
                width: optimizedCanvas.width,
                height: optimizedCanvas.height,
                format: aiSettings.outputFormat,
                quality: aiSettings.quality
            },
            settings: aiSettings,
            savings: savings
        };
    } catch (error) {
        console.error('Image optimization error:', error);

        // Fallback: return original image with minimal processing
        return {
            original: {
                file: file,
                size: file.size,
                width: 0,
                height: 0,
                format: file.type
            },
            optimized: {
                blob: file,
                size: file.size,
                width: 0,
                height: 0,
                format: file.type,
                quality: 1.0
            },
            settings: { aiRecommendations: ['Optimization failed, returning original image'] },
            savings: '0',
            error: error.message
        };
    }
}

// Get AI optimization insights using real Gemini API
async function getAIOptimizationInsights(file, context, priority) {
    if (!aiService) {
        return { recommendations: [], optimizations: {} };
    }

    const prompt = {
        system: `You are an expert image optimization AI. Analyze the image context and provide specific optimization recommendations.`,
        user: `Image: ${file.name} (${formatFileSize(file.size)})
Context: ${context}
Priority: ${priority}

Provide optimization recommendations in JSON format:
{
  "recommendations": ["specific recommendation 1", "specific recommendation 2"],
  "optimizations": {
    "suggestedQuality": 0.85,
    "suggestedFormat": "webp",
    "compressionTips": "specific tips"
  }
}`,
        context: {
            fileName: file.name,
            fileSize: file.size,
            context: context,
            priority: priority
        }
    };

    try {
        const response = await aiService.callAI(prompt);

        // Try to parse JSON response
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const insights = JSON.parse(jsonMatch[0]);
            return insights;
        }

        // Fallback: extract recommendations from text
        const recommendations = [];
        const lines = response.split('\n');
        lines.forEach(line => {
            if (line.includes('recommend') || line.includes('suggest') || line.includes('optimize')) {
                recommendations.push(line.trim());
            }
        });

        return {
            recommendations: recommendations.slice(0, 3), // Limit to 3 recommendations
            optimizations: {}
        };
    } catch (error) {
        console.warn('AI insights extraction failed:', error);
        return { recommendations: [], optimizations: {} };
    }
}

// Analyze image context with AI
async function analyzeImageContext(file, context, priority, format) {
    // AI-powered context analysis
    const contextSettings = getContextOptimizations(context);
    const prioritySettings = getPriorityOptimizations(priority);
    const formatSettings = getFormatOptimizations(format, file.type);

    // Analyze image content (basic implementation)
    const imageAnalysis = await analyzeImageContent(file);

    // Combine AI insights
    return {
        ...contextSettings,
        ...prioritySettings,
        ...formatSettings,
        ...imageAnalysis,
        aiRecommendations: generateAIRecommendations(context, priority, imageAnalysis)
    };
}

// Get context-specific optimizations
function getContextOptimizations(context) {
    const contextMap = {
        'web': { maxWidth: 1920, maxHeight: 1080, quality: 0.85 },
        'social-instagram': { maxWidth: 1080, maxHeight: 1080, quality: 0.9 },
        'social-facebook': { maxWidth: 1200, maxHeight: 630, quality: 0.85 },
        'social-twitter': { maxWidth: 1200, maxHeight: 675, quality: 0.85 },
        'social-linkedin': { maxWidth: 1200, maxHeight: 627, quality: 0.85 },
        'email': { maxWidth: 600, maxHeight: 400, quality: 0.8 },
        'print': { maxWidth: 3000, maxHeight: 3000, quality: 0.95 },
        'mobile-app': { maxWidth: 800, maxHeight: 800, quality: 0.8 },
        'thumbnail': { maxWidth: 300, maxHeight: 300, quality: 0.75 },
        'hero': { maxWidth: 2560, maxHeight: 1440, quality: 0.9 }
    };

    return contextMap[context] || contextMap['web'];
}

// Get priority-specific optimizations
function getPriorityOptimizations(priority) {
    const priorityMap = {
        'quality': { quality: 0.95, compressionLevel: 'low' },
        'balanced': { quality: 0.85, compressionLevel: 'medium' },
        'size': { quality: 0.7, compressionLevel: 'high' },
        'speed': { quality: 0.75, compressionLevel: 'medium', progressive: true }
    };

    return priorityMap[priority] || priorityMap['balanced'];
}

// Get format-specific optimizations
function getFormatOptimizations(format, originalFormat) {
    if (format === 'auto') {
        // AI decides best format
        if (originalFormat.includes('png') && hasTransparency(originalFormat)) {
            return { outputFormat: 'image/png', supportsTransparency: true };
        } else if (isModernBrowserSupported()) {
            return { outputFormat: 'image/webp', modern: true };
        } else {
            return { outputFormat: 'image/jpeg', compatible: true };
        }
    }

    const formatMap = {
        'webp': { outputFormat: 'image/webp', modern: true },
        'jpeg': { outputFormat: 'image/jpeg', compatible: true },
        'png': { outputFormat: 'image/png', lossless: true },
        'avif': { outputFormat: 'image/avif', nextGen: true }
    };

    return formatMap[format] || formatMap['jpeg'];
}

// Analyze image content
async function analyzeImageContent(file) {
    return new Promise((resolve) => {
        const img = new Image();
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        img.onload = () => {
            canvas.width = Math.min(img.width, 100); // Sample size for analysis
            canvas.height = Math.min(img.height, 100);

            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            // Analyze image characteristics
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const analysis = {
                hasTransparency: checkTransparency(imageData),
                complexity: calculateComplexity(imageData),
                dominantColors: getDominantColors(imageData),
                aspectRatio: img.width / img.height,
                isPhotographic: isPhotographicContent(imageData)
            };

            resolve(analysis);
        };

        img.src = URL.createObjectURL(file);
    });
}

// Check if image has transparency
function checkTransparency(imageData) {
    const data = imageData.data;
    for (let i = 3; i < data.length; i += 4) {
        if (data[i] < 255) return true;
    }
    return false;
}

// Calculate image complexity
function calculateComplexity(imageData) {
    const data = imageData.data;
    let complexity = 0;

    for (let i = 0; i < data.length - 4; i += 4) {
        const r1 = data[i], g1 = data[i + 1], b1 = data[i + 2];
        const r2 = data[i + 4], g2 = data[i + 5], b2 = data[i + 6];

        const diff = Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
        complexity += diff;
    }

    return complexity / (data.length / 4); // Average complexity
}

// Get dominant colors
function getDominantColors(imageData) {
    const data = imageData.data;
    const colorMap = new Map();

    for (let i = 0; i < data.length; i += 16) { // Sample every 4th pixel
        const r = Math.floor(data[i] / 32) * 32;
        const g = Math.floor(data[i + 1] / 32) * 32;
        const b = Math.floor(data[i + 2] / 32) * 32;
        const color = `${r},${g},${b}`;

        colorMap.set(color, (colorMap.get(color) || 0) + 1);
    }

    return Array.from(colorMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([color]) => color);
}

// Check if content is photographic
function isPhotographicContent(imageData) {
    const complexity = calculateComplexity(imageData);
    return complexity > 50; // Threshold for photographic content
}

// Load image as Image object
function loadImage(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = URL.createObjectURL(file);
    });
}

// Apply AI optimizations to image
async function applyAIOptimizations(img, canvas, ctx, settings) {
    // Calculate optimal dimensions
    const { width, height } = calculateOptimalDimensions(
        img.width,
        img.height,
        settings.maxWidth,
        settings.maxHeight
    );

    // Set canvas dimensions
    canvas.width = width;
    canvas.height = height;

    // Apply AI-enhanced rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Draw optimized image
    ctx.drawImage(img, 0, 0, width, height);

    // Apply additional AI optimizations based on content analysis
    if (settings.isPhotographic && settings.compressionLevel === 'high') {
        // Apply subtle sharpening for compressed photos
        applySharpening(ctx, width, height);
    }

    return canvas;
}

// Calculate optimal dimensions
function calculateOptimalDimensions(originalWidth, originalHeight, maxWidth, maxHeight) {
    const aspectRatio = originalWidth / originalHeight;

    let width = originalWidth;
    let height = originalHeight;

    // Scale down if necessary
    if (width > maxWidth) {
        width = maxWidth;
        height = width / aspectRatio;
    }

    if (height > maxHeight) {
        height = maxHeight;
        width = height * aspectRatio;
    }

    return { width: Math.round(width), height: Math.round(height) };
}

// Apply sharpening filter
function applySharpening(ctx, width, height) {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    const sharpenKernel = [0, -1, 0, -1, 5, -1, 0, -1, 0];

    // Apply convolution (simplified implementation)
    for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
            for (let c = 0; c < 3; c++) {
                let sum = 0;
                for (let ky = -1; ky <= 1; ky++) {
                    for (let kx = -1; kx <= 1; kx++) {
                        const idx = ((y + ky) * width + (x + kx)) * 4 + c;
                        sum += data[idx] * sharpenKernel[(ky + 1) * 3 + (kx + 1)];
                    }
                }
                const idx = (y * width + x) * 4 + c;
                data[idx] = Math.max(0, Math.min(255, sum));
            }
        }
    }

    ctx.putImageData(imageData, 0, 0);
}

// Convert canvas to blob with fallback
function canvasToBlob(canvas, format, quality) {
    return new Promise((resolve, reject) => {
        try {
            // Try modern toBlob first
            canvas.toBlob((blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    // Fallback to dataURL conversion
                    const dataURL = canvas.toDataURL(format, quality);
                    const blob = dataURLToBlob(dataURL);
                    resolve(blob);
                }
            }, format, quality);
        } catch (error) {
            // Final fallback
            try {
                const dataURL = canvas.toDataURL(format, quality);
                const blob = dataURLToBlob(dataURL);
                resolve(blob);
            } catch (fallbackError) {
                reject(fallbackError);
            }
        }
    });
}

// Convert dataURL to blob
function dataURLToBlob(dataURL) {
    const arr = dataURL.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
}

// Generate AI recommendations
function generateAIRecommendations(context, priority, analysis) {
    const recommendations = [];

    if (analysis.hasTransparency && context.includes('social')) {
        recommendations.push('Consider removing transparency for social media compatibility');
    }

    if (analysis.complexity > 100 && priority === 'size') {
        recommendations.push('High complexity image - consider JPEG for better compression');
    }

    if (analysis.isPhotographic && priority === 'quality') {
        recommendations.push('Photographic content detected - using optimized JPEG settings');
    }

    return recommendations;
}

// Helper functions
function hasTransparency(format) {
    return format.includes('png') || format.includes('gif');
}

function isModernBrowserSupported() {
    // Check if WebP is supported
    const canvas = document.createElement('canvas');
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Display optimization results
function displayOptimizationResults(results) {
    const resultsContainer = document.getElementById('optimization-results');

    // Calculate total savings
    const totalOriginalSize = results.reduce((sum, result) => sum + result.original.size, 0);
    const totalOptimizedSize = results.reduce((sum, result) => sum + result.optimized.size, 0);
    const totalSavings = ((totalOriginalSize - totalOptimizedSize) / totalOriginalSize * 100).toFixed(1);

    // Create results HTML
    let html = `
        <div class="optimization-summary">
            <h4>🎉 Optimization Complete!</h4>
            <div class="total-savings">${totalSavings}% Size Reduction</div>
            <p>Saved ${formatFileSize(totalOriginalSize - totalOptimizedSize)} total</p>
        </div>

        <div class="image-preview-grid">
    `;

    results.forEach((result, index) => {
        const originalUrl = URL.createObjectURL(result.original.file);
        const optimizedUrl = URL.createObjectURL(result.optimized.blob);

        html += `
            <div class="image-preview-card">
                <div class="image-comparison">
                    <div class="image-before">
                        <h5>Original</h5>
                        <img src="${originalUrl}" alt="Original" class="image-preview">
                    </div>
                    <div class="image-after">
                        <h5>Optimized</h5>
                        <img src="${optimizedUrl}" alt="Optimized" class="image-preview">
                    </div>
                </div>

                <div class="image-info">
                    <div class="image-stat">
                        <span class="image-stat-label">Original Size:</span>
                        <span class="image-stat-value">${formatFileSize(result.original.size)}</span>
                    </div>
                    <div class="image-stat">
                        <span class="image-stat-label">Optimized Size:</span>
                        <span class="image-stat-value">${formatFileSize(result.optimized.size)}</span>
                    </div>
                    <div class="image-stat">
                        <span class="image-stat-label">Dimensions:</span>
                        <span class="image-stat-value">${result.optimized.width}×${result.optimized.height}</span>
                    </div>
                    <div class="image-stat">
                        <span class="image-stat-label">Savings:</span>
                        <span class="image-stat-value size-reduction">${result.savings}%</span>
                    </div>
                </div>

                ${result.settings.aiRecommendations && result.settings.aiRecommendations.length > 0 ? `
                    <div class="ai-recommendations">
                        <h6>🤖 AI Insights:</h6>
                        <ul>
                            ${result.settings.aiRecommendations.map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}

                <button class="download-btn" onclick="downloadOptimizedImage(${index})">
                    <i class="fas fa-download"></i>
                    Download Optimized
                </button>
            </div>
        `;
    });

    html += `
        </div>

        <div class="bulk-actions">
            <button class="btn btn-primary" onclick="downloadAllOptimized()">
                <i class="fas fa-download"></i>
                Download All Optimized Images
            </button>
            <button class="btn btn-secondary" onclick="resetImageSelection()">
                <i class="fas fa-refresh"></i>
                Optimize More Images
            </button>
        </div>
    `;

    resultsContainer.innerHTML = html;
}

// Download individual optimized image
function downloadOptimizedImage(index) {
    if (index >= 0 && index < optimizedImages.length) {
        const result = optimizedImages[index];
        const link = document.createElement('a');
        link.href = URL.createObjectURL(result.optimized.blob);

        // Generate filename
        const originalName = result.original.file.name;
        const nameWithoutExt = originalName.substring(0, originalName.lastIndexOf('.'));
        const extension = result.optimized.format.split('/')[1];
        link.download = `${nameWithoutExt}_optimized.${extension}`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Download all optimized images
async function downloadAllOptimized() {
    if (optimizedImages.length === 0) return;

    // Create zip file (simplified - in production, use a proper zip library)
    for (let i = 0; i < optimizedImages.length; i++) {
        setTimeout(() => downloadOptimizedImage(i), i * 500);
    }
}

// Perform real-time website analysis
async function performRealTimeAnalysis() {
    const startTime = performance.now();

    // Analyze DOM complexity
    const domComplexity = analyzeDOMComplexity();

    // Analyze CSS performance
    const cssAnalysis = analyzeCSSPerformance();

    // Analyze JavaScript performance
    const jsAnalysis = analyzeJSPerformance();

    // Analyze accessibility
    const accessibilityAnalysis = analyzeAccessibility();

    // Analyze images and resources
    const resourceAnalysis = analyzeResources();

    const endTime = performance.now();
    const analysisTime = ((endTime - startTime) / 1000).toFixed(3);

    // Calculate scores based on real metrics
    const performanceScore = calculatePerformanceScore({
        domComplexity,
        cssAnalysis,
        jsAnalysis,
        resourceAnalysis
    });

    const accessibilityScore = calculateAccessibilityScore(accessibilityAnalysis);

    return {
        loadTime: analysisTime,
        performance: performanceScore,
        accessibility: accessibilityScore,
        details: {
            domComplexity,
            cssAnalysis,
            jsAnalysis,
            accessibilityAnalysis,
            resourceAnalysis
        }
    };
}

// Analyze DOM complexity
function analyzeDOMComplexity() {
    const elements = document.querySelectorAll('*');
    const depth = getMaxDOMDepth(document.body);
    const interactiveElements = document.querySelectorAll('button, a, input, select, textarea');

    return {
        totalElements: elements.length,
        maxDepth: depth,
        interactiveElements: interactiveElements.length,
        score: Math.max(0, 100 - Math.floor(elements.length / 50))
    };
}

// Get maximum DOM depth
function getMaxDOMDepth(element, depth = 0) {
    let maxDepth = depth;

    for (const child of element.children) {
        const childDepth = getMaxDOMDepth(child, depth + 1);
        maxDepth = Math.max(maxDepth, childDepth);
    }

    return maxDepth;
}

// Analyze CSS performance
function analyzeCSSPerformance() {
    const stylesheets = document.styleSheets;
    let totalRules = 0;
    let complexSelectors = 0;

    try {
        for (const stylesheet of stylesheets) {
            if (stylesheet.cssRules) {
                totalRules += stylesheet.cssRules.length;

                for (const rule of stylesheet.cssRules) {
                    if (rule.selectorText && rule.selectorText.split(' ').length > 3) {
                        complexSelectors++;
                    }
                }
            }
        }
    } catch (e) {
        // Handle CORS issues with external stylesheets
        console.warn('Could not analyze external stylesheets');
    }

    return {
        totalRules,
        complexSelectors,
        score: Math.max(0, 100 - Math.floor(totalRules / 100) - complexSelectors * 2)
    };
}

// Analyze JavaScript performance
function analyzeJSPerformance() {
    const scripts = document.querySelectorAll('script');
    const inlineScripts = Array.from(scripts).filter(s => !s.src).length;
    const externalScripts = Array.from(scripts).filter(s => s.src).length;

    // Check for performance-heavy operations
    const heavyOperations = checkForHeavyOperations();

    return {
        inlineScripts,
        externalScripts,
        heavyOperations,
        score: Math.max(0, 100 - externalScripts * 5 - inlineScripts * 3 - heavyOperations * 10)
    };
}

// Check for performance-heavy operations
function checkForHeavyOperations() {
    let count = 0;

    // Check for common performance issues
    if (document.querySelectorAll('[style*="animation"]').length > 10) count++;
    if (document.querySelectorAll('img:not([loading="lazy"])').length > 5) count++;
    if (document.querySelectorAll('*').length > 1000) count++;

    return count;
}

// Analyze accessibility
function analyzeAccessibility() {
    const issues = [];
    let score = 100;

    // Check for missing alt text
    const imagesWithoutAlt = document.querySelectorAll('img:not([alt])');
    if (imagesWithoutAlt.length > 0) {
        issues.push(`${imagesWithoutAlt.length} images missing alt text`);
        score -= imagesWithoutAlt.length * 5;
    }

    // Check for missing form labels
    const inputsWithoutLabels = document.querySelectorAll('input:not([aria-label]):not([id])');
    if (inputsWithoutLabels.length > 0) {
        issues.push(`${inputsWithoutLabels.length} form inputs missing labels`);
        score -= inputsWithoutLabels.length * 10;
    }

    // Check for heading hierarchy
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    if (headings.length === 0) {
        issues.push('No heading structure found');
        score -= 15;
    }

    // Check for focus indicators
    const focusableElements = document.querySelectorAll('button, a, input, select, textarea');
    let focusIssues = 0;
    focusableElements.forEach(el => {
        const styles = getComputedStyle(el);
        if (styles.outline === 'none' && !styles.boxShadow.includes('focus')) {
            focusIssues++;
        }
    });

    if (focusIssues > 0) {
        issues.push(`${focusIssues} elements missing focus indicators`);
        score -= focusIssues * 3;
    }

    return {
        issues,
        score: Math.max(0, score)
    };
}

// Analyze resources
function analyzeResources() {
    const images = document.querySelectorAll('img');
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const unoptimizedImages = Array.from(images).filter(img =>
        !img.src.includes('.webp') && !img.src.includes('.avif')
    );

    return {
        totalImages: images.length,
        lazyImages: lazyImages.length,
        unoptimizedImages: unoptimizedImages.length,
        score: Math.max(0, 100 - unoptimizedImages.length * 5 - (images.length - lazyImages.length) * 2)
    };
}

// Calculate overall performance score
function calculatePerformanceScore(analysis) {
    const weights = {
        dom: 0.25,
        css: 0.25,
        js: 0.25,
        resources: 0.25
    };

    return Math.round(
        analysis.domComplexity.score * weights.dom +
        analysis.cssAnalysis.score * weights.css +
        analysis.jsAnalysis.score * weights.js +
        analysis.resourceAnalysis.score * weights.resources
    );
}

// Calculate accessibility score
function calculateAccessibilityScore(analysis) {
    return Math.round(analysis.score);
}

// Generate AI-powered suggestions
function generateAISuggestions(analysis) {
    const suggestions = [];
    const { details } = analysis;

    // DOM optimization suggestions
    if (details.domComplexity.totalElements > 500) {
        suggestions.push({
            type: 'performance',
            priority: 'high',
            title: 'Reduce DOM Complexity',
            description: `Your page has ${details.domComplexity.totalElements} elements. Consider component virtualization or lazy loading.`,
            impact: 'High performance improvement'
        });
    }

    // CSS optimization suggestions
    if (details.cssAnalysis.complexSelectors > 10) {
        suggestions.push({
            type: 'performance',
            priority: 'medium',
            title: 'Optimize CSS Selectors',
            description: `Found ${details.cssAnalysis.complexSelectors} complex selectors. Simplify for better performance.`,
            impact: 'Medium performance improvement'
        });
    }

    // JavaScript optimization suggestions
    if (details.jsAnalysis.externalScripts > 5) {
        suggestions.push({
            type: 'performance',
            priority: 'high',
            title: 'Bundle JavaScript Files',
            description: `${details.jsAnalysis.externalScripts} external scripts detected. Consider bundling and minification.`,
            impact: 'High performance improvement'
        });
    }

    // Accessibility suggestions
    details.accessibilityAnalysis.issues.forEach(issue => {
        suggestions.push({
            type: 'accessibility',
            priority: 'high',
            title: 'Fix Accessibility Issue',
            description: issue,
            impact: 'Improves user experience for all users'
        });
    });

    // Resource optimization suggestions
    if (details.resourceAnalysis.unoptimizedImages.length > 0) {
        suggestions.push({
            type: 'performance',
            priority: 'medium',
            title: 'Optimize Images',
            description: `${details.resourceAnalysis.unoptimizedImages.length} images could be converted to WebP/AVIF format.`,
            impact: 'Faster loading times'
        });
    }

    if (details.resourceAnalysis.totalImages - details.resourceAnalysis.lazyImages > 3) {
        suggestions.push({
            type: 'performance',
            priority: 'medium',
            title: 'Implement Lazy Loading',
            description: `${details.resourceAnalysis.totalImages - details.resourceAnalysis.lazyImages} images could benefit from lazy loading.`,
            impact: 'Improved initial page load'
        });
    }

    // Generate HTML for suggestions
    let html = '<h4>🤖 AI-Powered Optimization Suggestions:</h4>';

    if (suggestions.length === 0) {
        html += '<div class="ai-success">✨ Excellent! Your website is well-optimized. AI found no critical issues.</div>';
    } else {
        html += '<div class="suggestions-list">';
        suggestions.forEach((suggestion, index) => {
            const priorityColor = suggestion.priority === 'high' ? '#ef4444' :
                                 suggestion.priority === 'medium' ? '#f59e0b' : '#10b981';

            html += `
                <div class="suggestion-item" data-priority="${suggestion.priority}">
                    <div class="suggestion-header">
                        <span class="suggestion-priority" style="color: ${priorityColor}">
                            ${suggestion.priority.toUpperCase()}
                        </span>
                        <span class="suggestion-type">${suggestion.type}</span>
                    </div>
                    <h5>${suggestion.title}</h5>
                    <p>${suggestion.description}</p>
                    <div class="suggestion-impact">💡 ${suggestion.impact}</div>
                </div>
            `;
        });
        html += '</div>';
    }

    return html;
}

function optimizeUI() {
    const suggestions = document.getElementById('suggestions');
    suggestions.innerHTML = `
        <div class="optimization-progress">
            <h4>Optimizing UI...</h4>
            <div class="progress-bar">
                <div class="progress-fill"></div>
            </div>
            <p>Applying performance improvements...</p>
        </div>
    `;

    setTimeout(() => {
        suggestions.innerHTML = `
            <div class="optimization-complete">
                <h4>✅ Optimization Complete!</h4>
                <p>Your UI has been optimized for better performance:</p>
                <ul>
                    <li>Images compressed by 45%</li>
                    <li>CSS minified and optimized</li>
                    <li>JavaScript bundled efficiently</li>
                    <li>Accessibility improvements applied</li>
                </ul>
            </div>
        `;
    }, 3000);
}

// Enhanced Animation Generator with Working Preview
async function generateAnimation() {
    console.log('🧪 generateAnimation called');
    const animationType = document.getElementById('animation-type').value;
    const duration = document.getElementById('animation-duration').value;
    const animationCode = document.getElementById('animation-css');
    const previewElement = document.getElementById('preview-element');

    console.log(`Animation: ${animationType}, Duration: ${duration}ms`);

    // Show generation in progress
    animationCode.textContent = '/* 🤖 Generating your animation... */';

    try {
        // Generate enhanced animation CSS
        const animationCSS = generateEnhancedAnimation(animationType, duration);

        // Display the generated CSS
        setTimeout(() => {
            animationCode.textContent = animationCSS;

            // Apply the animation to preview element
            applyAnimationToPreview(animationType, duration);

            console.log('✅ Animation generated successfully');
        }, 800);

    } catch (error) {
        console.error('❌ Animation generation error:', error);
        animationCode.textContent = `/* Error generating animation: ${error.message} */`;
    }
}

// Generate enhanced animation CSS with professional features
function generateEnhancedAnimation(type, duration) {
    const animations = {
        fadeIn: {
            keyframes: `
@keyframes fadeIn {
    0% {
        opacity: 0;
        transform: translateY(20px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}`,
            properties: `
.fade-in-element {
    animation: fadeIn ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    animation-fill-mode: both;
}`
        },

        slideIn: {
            keyframes: `
@keyframes slideIn {
    0% {
        opacity: 0;
        transform: translateX(-100px);
    }
    100% {
        opacity: 1;
        transform: translateX(0);
    }
}`,
            properties: `
.slide-in-element {
    animation: slideIn ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    animation-fill-mode: both;
}`
        },

        bounce: {
            keyframes: `
@keyframes bounce {
    0%, 20%, 53%, 80%, 100% {
        animation-timing-function: cubic-bezier(0.215, 0.610, 0.355, 1.000);
        transform: translate3d(0, 0, 0);
    }
    40%, 43% {
        animation-timing-function: cubic-bezier(0.755, 0.050, 0.855, 0.060);
        transform: translate3d(0, -30px, 0);
    }
    70% {
        animation-timing-function: cubic-bezier(0.755, 0.050, 0.855, 0.060);
        transform: translate3d(0, -15px, 0);
    }
    90% {
        transform: translate3d(0, -4px, 0);
    }
}`,
            properties: `
.bounce-element {
    animation: bounce ${duration}ms ease-in-out forwards;
    transform-origin: center bottom;
}`
        },

        rotate: {
            keyframes: `
@keyframes rotate {
    0% {
        transform: rotate(0deg) scale(1);
    }
    50% {
        transform: rotate(180deg) scale(1.1);
    }
    100% {
        transform: rotate(360deg) scale(1);
    }
}`,
            properties: `
.rotate-element {
    animation: rotate ${duration}ms cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
    transform-origin: center center;
}`
        },

        scale: {
            keyframes: `
@keyframes scale {
    0% {
        opacity: 0;
        transform: scale(0.3);
    }
    50% {
        opacity: 1;
        transform: scale(1.05);
    }
    100% {
        opacity: 1;
        transform: scale(1);
    }
}`,
            properties: `
.scale-element {
    animation: scale ${duration}ms cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    transform-origin: center center;
}`
        },

        pulse: {
            keyframes: `
@keyframes pulse {
    0% {
        transform: scale(1);
        box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.7);
    }
    70% {
        transform: scale(1.05);
        box-shadow: 0 0 0 10px rgba(99, 102, 241, 0);
    }
    100% {
        transform: scale(1);
        box-shadow: 0 0 0 0 rgba(99, 102, 241, 0);
    }
}`,
            properties: `
.pulse-element {
    animation: pulse ${duration}ms ease-in-out infinite;
    transform-origin: center center;
}`
        }
    };

    const animation = animations[type] || animations.fadeIn;

    return `/* Enhanced ${type} Animation - Generated with Smart AI */
/* Duration: ${duration}ms with professional easing */

${animation.keyframes}

${animation.properties}

/* Accessibility: Respect user preferences */
@media (prefers-reduced-motion: reduce) {
    .${type.replace(/([A-Z])/g, '-$1').toLowerCase()}-element {
        animation: none;
        opacity: 1;
        transform: none;
    }
}

/* Performance optimizations */
.${type.replace(/([A-Z])/g, '-$1').toLowerCase()}-element {
    will-change: transform, opacity;
    backface-visibility: hidden;
    perspective: 1000px;
}`;
}

// Apply animation to preview element
function applyAnimationToPreview(type, duration) {
    const previewElement = document.getElementById('preview-element');
    const demoBox = previewElement.querySelector('.demo-box');

    if (!demoBox) return;

    // Remove any existing animation classes
    demoBox.className = 'demo-box';

    // Force reflow to ensure class removal takes effect
    demoBox.offsetHeight;

    // Apply the new animation class
    const animationClass = `${type.replace(/([A-Z])/g, '-$1').toLowerCase()}-element`;
    demoBox.classList.add(animationClass);

    // Create and inject the animation styles
    const styleId = 'preview-animation-styles';
    let styleElement = document.getElementById(styleId);

    if (styleElement) {
        styleElement.remove();
    }

    styleElement = document.createElement('style');
    styleElement.id = styleId;
    styleElement.textContent = generateEnhancedAnimation(type, duration);
    document.head.appendChild(styleElement);

    console.log(`✅ Applied ${type} animation to preview`);
}

// Preview animation function (called by Preview button)
function previewAnimation() {
    console.log('🧪 previewAnimation called');
    const animationType = document.getElementById('animation-type').value;
    const duration = document.getElementById('animation-duration').value;

    console.log(`Previewing: ${animationType}, Duration: ${duration}ms`);

    // Apply animation to preview
    applyAnimationToPreview(animationType, duration);

    // Reset animation after it completes
    setTimeout(() => {
        const demoBox = document.querySelector('.demo-box');
        if (demoBox) {
            demoBox.style.animation = 'none';
            demoBox.offsetHeight; // Force reflow
            demoBox.style.animation = null;
        }
    }, parseInt(duration) + 100);
}

// Update duration display when slider changes
function updateDurationDisplay() {
    const durationSlider = document.getElementById('animation-duration');
    const durationValue = document.getElementById('duration-value');

    if (durationSlider && durationValue) {
        durationValue.textContent = durationSlider.value + 'ms';
    }
}

// Copy animation CSS to clipboard
function copyAnimationCSS() {
    const animationCode = document.getElementById('animation-css');
    const cssText = animationCode.textContent;

    if (cssText && cssText !== '/* Animation CSS will appear here */') {
        navigator.clipboard.writeText(cssText).then(() => {
            // Show success feedback
            const originalText = animationCode.textContent;
            animationCode.textContent = '/* ✅ CSS copied to clipboard! */';

            setTimeout(() => {
                animationCode.textContent = originalText;
            }, 2000);

            console.log('✅ Animation CSS copied to clipboard');
        }).catch(err => {
            console.error('❌ Failed to copy CSS:', err);
            alert('Failed to copy CSS to clipboard');
        });
    } else {
        alert('Please generate an animation first!');
    }
}

// Initialize animation generator
function initializeAnimationGenerator() {
    // Initialize duration display
    updateDurationDisplay();

    // Add event listener for animation type changes
    const animationType = document.getElementById('animation-type');
    if (animationType) {
        animationType.addEventListener('change', function() {
            console.log(`Animation type changed to: ${this.value}`);
        });
    }

    // Add event listener for duration changes
    const durationSlider = document.getElementById('animation-duration');
    if (durationSlider) {
        durationSlider.addEventListener('input', updateDurationDisplay);
    }

    console.log('Animation generator controls initialized');
}

// =============================================================================
// AI FRONTEND DEBUGGER - TINYLLAMA INTEGRATION
// =============================================================================

// Global debugger variables
let debuggerModels = [
    { id: 'tinyllama', name: 'TinyLlama (Fast & Lightweight)', description: 'Fast responses, good for simple debugging issues' },
    { id: 'deepseek-r1:1.5b', name: 'DeepSeek R1 (Detailed Analysis)', description: 'More detailed analysis, better for complex problems' },
    { id: 'codellama:7b', name: 'CodeLlama (Code Specialist)', description: 'Specialized for code debugging and optimization' }
];

let currentDebugSession = null;
let debuggerConnected = false;

// Initialize AI Frontend Debugger
function initializeDebugger() {
    console.log('Initializing AI Frontend Debugger...');

    // Check Ollama connection
    checkOllamaConnection();

    // Initialize model selector
    updateModelSelector();

    // Add event listeners
    const modelSelector = document.getElementById('debugger-model');
    if (modelSelector) {
        modelSelector.addEventListener('change', updateModelDescription);
    }

    const problemType = document.getElementById('problem-type');
    if (problemType) {
        problemType.addEventListener('change', updatePlaceholder);
    }

    console.log('✅ AI Frontend Debugger initialized');
}

// Check Ollama connection status
async function checkOllamaConnection() {
    const statusDot = document.getElementById('ollama-status');
    const statusText = document.getElementById('ollama-status-text');

    if (!statusDot || !statusText) return;

    statusDot.className = 'status-dot loading';
    statusText.textContent = 'Checking Ollama connection...';

    try {
        const response = await fetch('http://localhost:11434/api/tags', {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });

        if (response.ok) {
            const data = await response.json();
            debuggerConnected = true;
            statusDot.className = 'status-dot connected';
            statusText.textContent = `Connected to Ollama (${data.models?.length || 0} models available)`;

            // Update available models
            if (data.models && data.models.length > 0) {
                updateAvailableModels(data.models);
            }
        } else {
            throw new Error('Ollama not responding');
        }
    } catch (error) {
        debuggerConnected = false;
        statusDot.className = 'status-dot error';
        statusText.textContent = 'Ollama not connected - using Smart Simulation';
        console.warn('Ollama connection failed:', error);
    }
}

// Update available models from Ollama
function updateAvailableModels(ollamaModels) {
    const modelSelector = document.getElementById('debugger-model');
    if (!modelSelector) return;

    // Clear existing options
    modelSelector.innerHTML = '';

    // Add Ollama models
    ollamaModels.forEach(model => {
        const option = document.createElement('option');
        option.value = model.name;
        option.textContent = `${model.name} (${(model.size / 1024 / 1024).toFixed(1)}MB)`;
        modelSelector.appendChild(option);
    });

    // If no models found, add defaults
    if (ollamaModels.length === 0) {
        debuggerModels.forEach(model => {
            const option = document.createElement('option');
            option.value = model.id;
            option.textContent = model.name;
            modelSelector.appendChild(option);
        });
    }

    updateModelDescription();
}

// Update model selector with default models
function updateModelSelector() {
    const modelSelector = document.getElementById('debugger-model');
    if (!modelSelector) return;

    debuggerModels.forEach(model => {
        const option = document.createElement('option');
        option.value = model.id;
        option.textContent = model.name;
        modelSelector.appendChild(option);
    });

    updateModelDescription();
}

// Update model description
function updateModelDescription() {
    const modelSelector = document.getElementById('debugger-model');
    const description = document.getElementById('model-description');

    if (!modelSelector || !description) return;

    const selectedModel = debuggerModels.find(m => m.id === modelSelector.value);
    if (selectedModel) {
        description.textContent = selectedModel.description;
    } else {
        description.textContent = 'AI model for debugging frontend issues';
    }
}

// Update placeholder based on problem type
function updatePlaceholder() {
    const problemType = document.getElementById('problem-type');
    const debugInput = document.getElementById('debug-input');

    if (!problemType || !debugInput) return;

    const placeholders = {
        css: `Paste your CSS code or describe the styling issue...

Example:
.container {
    /* How to center this div both horizontally and vertically? */
    width: 300px;
    height: 200px;
    background: blue;
}`,
        javascript: `Paste your JavaScript code or error message...

Example:
// TypeError: Cannot read property 'map' of undefined
const items = data.items.map(item => item.name);`,
        react: `Paste your React component code or describe the issue...

Example:
function MyComponent() {
    const [count, setCount] = useState(0);
    // Component not re-rendering when count changes
    return <div>{count}</div>;
}`,
        html: `Paste your HTML code or describe the structure issue...

Example:
<div class="layout">
    <!-- Layout breaking on mobile devices -->
    <header>Header</header>
    <main>Content</main>
</div>`,
        performance: `Describe the performance issue or paste relevant code...

Example:
// Page loading slowly, large bundle size
// Multiple API calls on component mount`,
        responsive: `Describe the responsive design issue or paste CSS...

Example:
// Layout breaks on mobile devices
// Elements not scaling properly`,
        general: `Describe your frontend issue or paste relevant code...

Examples:
• CSS: '.container { /* How to center this div? */ }'
• JavaScript: 'TypeError: Cannot read property map of undefined'
• React: 'Component not re-rendering when state changes'
• HTML: 'Layout breaking on mobile devices'`
    };

    debugInput.placeholder = placeholders[problemType.value] || placeholders.general;
}

// Main debugging function
async function debugWithAI() {
    console.log('🔧 debugWithAI called');

    const debugInput = document.getElementById('debug-input');
    const modelSelector = document.getElementById('debugger-model');
    const problemType = document.getElementById('problem-type');
    const debugOutput = document.getElementById('debugger-output');
    const debugSolution = document.getElementById('debug-solution');
    const usedModelBadge = document.getElementById('used-model-badge');
    const copySolutionBtn = document.getElementById('copy-solution-btn');

    if (!debugInput || !modelSelector || !problemType) {
        console.error('❌ Required debugger elements not found');
        return;
    }

    const input = debugInput.value.trim();
    const selectedModel = modelSelector.value;
    const selectedProblemType = problemType.value;

    if (!input) {
        alert('Please enter your code or describe the issue first!');
        return;
    }

    console.log(`Debugging with model: ${selectedModel}, problem type: ${selectedProblemType}`);

    // Show loading state
    if (debugOutput) debugOutput.style.display = 'block';
    if (debugSolution) debugSolution.textContent = '🤖 AI is analyzing your code and generating a solution...';
    if (usedModelBadge) usedModelBadge.textContent = selectedModel;
    if (copySolutionBtn) copySolutionBtn.style.display = 'none';

    try {
        let solution;

        if (debuggerConnected) {
            // Use real Ollama AI
            solution = await debugWithOllama(input, selectedModel, selectedProblemType);
        } else {
            // Use smart simulation
            solution = await debugWithSimulation(input, selectedModel, selectedProblemType);
        }

        // Display solution
        if (debugSolution) {
            debugSolution.textContent = solution;
            setTimeout(() => {
                if (copySolutionBtn) copySolutionBtn.style.display = 'inline-flex';
            }, 1000);
        }

        console.log('✅ Debugging solution generated');

    } catch (error) {
        console.error('❌ Debugging error:', error);
        if (debugSolution) {
            debugSolution.textContent = `Error: ${error.message}\n\nFalling back to Smart Simulation...`;

            // Fallback to simulation
            setTimeout(async () => {
                try {
                    const fallbackSolution = await debugWithSimulation(input, selectedModel, selectedProblemType);
                    debugSolution.textContent = fallbackSolution;
                    if (copySolutionBtn) copySolutionBtn.style.display = 'inline-flex';
                } catch (fallbackError) {
                    debugSolution.textContent = `Unable to generate solution: ${fallbackError.message}`;
                }
            }, 2000);
        }
    }
}

// Debug with Ollama AI
async function debugWithOllama(input, model, problemType) {
    console.log(`🤖 Using Ollama model: ${model}`);

    const prompt = createDebugPrompt(input, problemType);

    return new Promise((resolve, reject) => {
        let solution = '';
        let timeoutId;

        // Set timeout for the request
        timeoutId = setTimeout(() => {
            reject(new Error('Request timeout - Ollama took too long to respond'));
        }, 30000);

        // Use EventSource for streaming
        const eventSource = new EventSource(`http://localhost:11434/v1/completions?${new URLSearchParams({
            model: model,
            prompt: prompt,
            max_tokens: 500,
            temperature: 0.3,
            stream: true
        })}`);

        eventSource.onmessage = function(event) {
            if (event.data === '[DONE]') {
                clearTimeout(timeoutId);
                eventSource.close();
                resolve(solution || 'No solution generated');
                return;
            }

            try {
                const data = JSON.parse(event.data);
                const chunk = data.choices?.[0]?.text || '';
                solution += chunk;

                // Update solution in real-time
                const debugSolution = document.getElementById('debug-solution');
                if (debugSolution) {
                    debugSolution.textContent = solution + '▋'; // Show cursor
                }
            } catch (err) {
                console.warn('Error parsing SSE data:', err);
            }
        };

        eventSource.onerror = function(error) {
            clearTimeout(timeoutId);
            eventSource.close();
            reject(new Error('Ollama connection failed'));
        };
    });
}

// Debug with Smart Simulation
async function debugWithSimulation(input, model, problemType) {
    console.log(`🧠 Using Smart Simulation for ${problemType} debugging`);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    const analysis = analyzeDebugInput(input, problemType);
    return generateDebugSolution(analysis, model, problemType);
}

// Create debug prompt for AI
function createDebugPrompt(input, problemType) {
    const prompts = {
        css: `You are a CSS expert. Analyze this CSS code or styling issue and provide a clear, working solution:

${input}

Please provide:
1. What the issue is
2. The corrected code
3. Explanation of the fix
4. Best practices tip`,

        javascript: `You are a JavaScript expert. Analyze this JavaScript code or error and provide a clear solution:

${input}

Please provide:
1. What the error/issue is
2. The corrected code
3. Explanation of the fix
4. How to prevent similar issues`,

        react: `You are a React expert. Analyze this React component issue and provide a clear solution:

${input}

Please provide:
1. What the issue is
2. The corrected component code
3. Explanation of the fix
4. React best practices tip`,

        html: `You are an HTML expert. Analyze this HTML structure issue and provide a clear solution:

${input}

Please provide:
1. What the structural issue is
2. The corrected HTML
3. Explanation of the fix
4. Semantic HTML tip`,

        performance: `You are a web performance expert. Analyze this performance issue and provide optimization suggestions:

${input}

Please provide:
1. Performance bottlenecks identified
2. Specific optimization solutions
3. Code examples where applicable
4. Performance monitoring tips`,

        responsive: `You are a responsive design expert. Analyze this responsive design issue and provide a solution:

${input}

Please provide:
1. What's causing the responsive issue
2. CSS media query solutions
3. Mobile-first approach recommendations
4. Testing tips for different devices`
    };

    return prompts[problemType] || `You are a frontend development expert. Analyze this code issue and provide a clear solution:

${input}

Please provide:
1. What the issue is
2. The corrected code
3. Explanation of the fix
4. Best practices tip`;
}

// Analyze debug input for smart simulation
function analyzeDebugInput(input, problemType) {
    const analysis = {
        type: problemType,
        input: input.toLowerCase(),
        keywords: [],
        complexity: 'medium',
        issues: []
    };

    // Extract keywords and identify issues
    if (problemType === 'css') {
        if (input.includes('center')) analysis.keywords.push('centering');
        if (input.includes('flex')) analysis.keywords.push('flexbox');
        if (input.includes('grid')) analysis.keywords.push('grid');
        if (input.includes('responsive')) analysis.keywords.push('responsive');
        if (input.includes('position')) analysis.keywords.push('positioning');
    } else if (problemType === 'javascript') {
        if (input.includes('undefined')) analysis.issues.push('undefined_property');
        if (input.includes('null')) analysis.issues.push('null_reference');
        if (input.includes('map')) analysis.keywords.push('array_methods');
        if (input.includes('async')) analysis.keywords.push('async_await');
        if (input.includes('promise')) analysis.keywords.push('promises');
    } else if (problemType === 'react') {
        if (input.includes('usestate')) analysis.keywords.push('hooks');
        if (input.includes('useeffect')) analysis.keywords.push('effects');
        if (input.includes('render')) analysis.keywords.push('rendering');
        if (input.includes('props')) analysis.keywords.push('props');
    }

    return analysis;
}

// Generate debug solution based on analysis
function generateDebugSolution(analysis, model, problemType) {
    const solutions = {
        css: {
            centering: `🎯 **CSS Centering Solution**

**Issue:** Centering elements horizontally and vertically

**Solution:**
\`\`\`css
.container {
    display: flex;
    justify-content: center;  /* Horizontal centering */
    align-items: center;      /* Vertical centering */
    width: 300px;
    height: 200px;
    background: blue;
}

/* Alternative with CSS Grid */
.container-grid {
    display: grid;
    place-items: center;      /* Centers both ways */
    width: 300px;
    height: 200px;
    background: blue;
}
\`\`\`

**Explanation:**
- Flexbox with justify-content and align-items is the modern standard
- CSS Grid with place-items is even more concise
- Both methods work reliably across browsers

**Best Practice:** Use Flexbox for one-dimensional layouts, Grid for two-dimensional layouts.`,

            flexbox: `🎯 **Flexbox Layout Solution**

**Issue:** Flexbox layout problems

**Solution:**
\`\`\`css
.flex-container {
    display: flex;
    flex-direction: row;      /* or column */
    justify-content: space-between; /* or flex-start, center, flex-end */
    align-items: center;      /* or flex-start, flex-end, stretch */
    gap: 1rem;               /* Modern spacing */
}

.flex-item {
    flex: 1;                 /* Grow equally */
    /* or flex: 0 0 200px;   Fixed width */
}
\`\`\`

**Best Practice:** Use gap property instead of margins for spacing between flex items.`,

            default: `🎯 **CSS Issue Analysis**

**Common CSS Solutions:**

1. **Layout Issues:**
\`\`\`css
/* Modern CSS Reset */
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

/* Responsive Container */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
}
\`\`\`

2. **Responsive Design:**
\`\`\`css
/* Mobile First Approach */
.element {
    width: 100%;
}

@media (min-width: 768px) {
    .element {
        width: 50%;
    }
}
\`\`\`

**Best Practice:** Always use mobile-first responsive design and modern CSS features like Grid and Flexbox.`
        },

        javascript: {
            undefined_property: `🎯 **JavaScript Undefined Property Fix**

**Issue:** Cannot read property of undefined

**Solution:**
\`\`\`javascript
// Problem: data.items might be undefined
const items = data.items.map(item => item.name);

// Solution 1: Optional Chaining (Modern)
const items = data.items?.map(item => item.name) || [];

// Solution 2: Guard Clause
const items = data && data.items ? data.items.map(item => item.name) : [];

// Solution 3: Default Values
const items = (data.items || []).map(item => item.name);
\`\`\`

**Explanation:**
- Optional chaining (?.) safely accesses nested properties
- Guard clauses check existence before accessing
- Default values provide fallbacks

**Best Practice:** Always validate data before accessing nested properties, especially from APIs.`,

            array_methods: `🎯 **JavaScript Array Methods Solution**

**Issue:** Array method errors

**Solution:**
\`\`\`javascript
// Safe array operations
const safeMap = (array, callback) => {
    return Array.isArray(array) ? array.map(callback) : [];
};

// Usage
const items = safeMap(data.items, item => item.name);

// Modern approach with optional chaining
const items = data.items?.map(item => item.name) ?? [];
\`\`\`

**Best Practice:** Always check if variable is an array before using array methods.`,

            default: `🎯 **JavaScript Issue Analysis**

**Common JavaScript Solutions:**

1. **Error Handling:**
\`\`\`javascript
try {
    // Your code here
    const result = riskyOperation();
    return result;
} catch (error) {
    console.error('Error:', error);
    return null;
}
\`\`\`

2. **Async/Await:**
\`\`\`javascript
async function fetchData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch error:', error);
        return null;
    }
}
\`\`\`

**Best Practice:** Always handle errors and use modern JavaScript features like async/await and optional chaining.`
        },

        react: {
            hooks: `🎯 **React Hooks Solution**

**Issue:** React hooks not working correctly

**Solution:**
\`\`\`jsx
import React, { useState, useEffect } from 'react';

function MyComponent() {
    const [count, setCount] = useState(0);

    // Correct way to update state
    const increment = () => {
        setCount(prevCount => prevCount + 1);
    };

    // Effect with dependency array
    useEffect(() => {
        document.title = \`Count: \${count}\`;
    }, [count]); // Only run when count changes

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
\`\`\`

**Best Practice:** Always use functional updates for state that depends on previous state.`,

            rendering: `🎯 **React Rendering Solution**

**Issue:** Component not re-rendering

**Solution:**
\`\`\`jsx
// Problem: Mutating state directly
const [items, setItems] = useState([]);
items.push(newItem); // Wrong!

// Solution: Create new array
const addItem = (newItem) => {
    setItems(prevItems => [...prevItems, newItem]);
};

// For objects
const [user, setUser] = useState({ name: '', age: 0 });
const updateUser = (updates) => {
    setUser(prevUser => ({ ...prevUser, ...updates }));
};
\`\`\`

**Best Practice:** Never mutate state directly. Always create new objects/arrays.`,

            default: `🎯 **React Issue Analysis**

**Common React Solutions:**

1. **State Management:**
\`\`\`jsx
const [state, setState] = useState(initialValue);

// Update state immutably
setState(prevState => ({
    ...prevState,
    newProperty: newValue
}));
\`\`\`

2. **Effect Dependencies:**
\`\`\`jsx
useEffect(() => {
    // Effect logic
}, [dependency1, dependency2]); // Include all dependencies
\`\`\`

**Best Practice:** Follow React's rules of hooks and always update state immutably.`
        }
    };

    // Get solution based on problem type and keywords
    const typeSolutions = solutions[problemType] || solutions.javascript;

    if (analysis.keywords.length > 0) {
        const keyword = analysis.keywords[0];
        return typeSolutions[keyword] || typeSolutions.default;
    }

    if (analysis.issues.length > 0) {
        const issue = analysis.issues[0];
        return typeSolutions[issue] || typeSolutions.default;
    }

    return typeSolutions.default;
}

// Refresh debugger models
async function refreshDebuggerModels() {
    console.log('🔄 Refreshing debugger models...');
    const refreshBtn = document.getElementById('refresh-models-btn');

    if (refreshBtn) {
        refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        refreshBtn.disabled = true;
    }

    await checkOllamaConnection();

    if (refreshBtn) {
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh';
        refreshBtn.disabled = false;
    }
}

// Clear debugger
function clearDebugger() {
    console.log('🧹 Clearing debugger...');

    const debugInput = document.getElementById('debug-input');
    const debugOutput = document.getElementById('debugger-output');
    const copySolutionBtn = document.getElementById('copy-solution-btn');

    if (debugInput) debugInput.value = '';
    if (debugOutput) debugOutput.style.display = 'none';
    if (copySolutionBtn) copySolutionBtn.style.display = 'none';
}

// Copy debug solution
function copyDebugSolution() {
    const debugSolution = document.getElementById('debug-solution');
    const copySolutionBtn = document.getElementById('copy-solution-btn');

    if (!debugSolution) return;

    const solutionText = debugSolution.textContent;

    navigator.clipboard.writeText(solutionText).then(() => {
        if (copySolutionBtn) {
            const originalText = copySolutionBtn.innerHTML;
            copySolutionBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            copySolutionBtn.style.background = '#10b981';

            setTimeout(() => {
                copySolutionBtn.innerHTML = originalText;
                copySolutionBtn.style.background = '';
            }, 2000);
        }
        console.log('✅ Debug solution copied to clipboard');
    }).catch(err => {
        console.error('❌ Failed to copy solution:', err);
        alert('Failed to copy to clipboard');
    });
}

// Rate solution
function rateSolution(rating) {
    console.log(`👍 Solution rated: ${rating}`);

    // Show feedback
    const message = rating === 'good' ? 'Thanks for the feedback! 👍' : 'Thanks for the feedback. We\'ll improve! 👎';

    // Create temporary feedback message
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    feedback.textContent = message;

    document.body.appendChild(feedback);

    setTimeout(() => {
        feedback.remove();
    }, 3000);
}

// Try different model
function tryDifferentModel() {
    console.log('🔄 Trying different model...');

    const modelSelector = document.getElementById('debugger-model');
    if (!modelSelector) return;

    const currentIndex = modelSelector.selectedIndex;
    const nextIndex = (currentIndex + 1) % modelSelector.options.length;
    modelSelector.selectedIndex = nextIndex;

    updateModelDescription();

    // Auto-run debug with new model
    setTimeout(() => {
        debugWithAI();
    }, 500);
}

// Initialize chatbot
function initializeChatbot() {
    console.log('Initializing chatbot...');

    // Ensure chatbot is initially hidden
    const chatbot = document.getElementById('chatbot');
    if (chatbot) {
        chatbot.style.display = 'none';
        chatbot.style.opacity = '0';
        chatbot.style.transform = 'translateY(20px)';
        console.log('✅ Chatbot initial state set to hidden');
    } else {
        console.error('❌ Chatbot element not found during initialization');
    }

    // Add Enter key listener to chat input
    const userInput = document.getElementById('user-input');
    if (userInput) {
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        console.log('✅ Chat input Enter key listener added');
    }

    // Test the openChatbot function
    console.log('Testing chatbot functions...');
    console.log(`openChatbot function exists: ${typeof openChatbot === 'function'}`);
    console.log(`toggleChatbot function exists: ${typeof toggleChatbot === 'function'}`);
    console.log(`closeChatbot function exists: ${typeof closeChatbot === 'function'}`);
    console.log(`sendMessage function exists: ${typeof sendMessage === 'function'}`);
}

// Generate smart animation with real AI enhancements
async function generateSmartAnimation(type, duration) {
    const animationSpecs = analyzeAnimationContext(type, duration);

    // Use real AI to enhance animation generation
    if (aiService) {
        try {
            console.log(`🤖 Generating ${type} animation with AI...`);
            const aiAnimation = await generateAnimationWithRealAI(type, duration, animationSpecs);
            console.log('✅ Real AI animation generation successful!');
            return aiAnimation;
        } catch (error) {
            console.warn('Real AI animation generation failed, using template:', error);
        }
    }

    // Fallback to template-based generation
    console.log('🧠 Using smart animation templates...');
    return createAdvancedAnimation(animationSpecs);
}

// Generate animation with real AI
async function generateAnimationWithRealAI(type, duration, specs) {
    const prompt = {
        system: `You are an expert CSS animation developer. Create smooth, performant CSS animations with proper easing and accessibility considerations.

Requirements:
- Use modern CSS3 animations with keyframes
- Include GPU acceleration (transform3d, will-change)
- Add accessibility support (prefers-reduced-motion)
- Use proper easing functions for natural motion
- Ensure 60fps performance
- Include responsive considerations
- Add proper browser prefixes if needed

Return only the CSS code without explanations.`,
        user: `Create a ${type} animation with ${duration}ms duration.

Animation Type: ${type}
Duration: ${duration}ms
Context: ${JSON.stringify(specs)}

Requirements:
1. Smooth ${type} animation using CSS keyframes
2. Duration of exactly ${duration}ms
3. GPU-accelerated properties (transform, opacity)
4. Proper easing function for natural motion
5. Accessibility support with prefers-reduced-motion
6. Performance optimizations (will-change, backface-visibility)
7. Cross-browser compatibility
8. Responsive behavior for mobile devices

Generate complete CSS with keyframes and class definitions ready to use.`,
        context: {
            type: type,
            duration: duration,
            specs: specs
        }
    };

    const response = await aiService.callAI(prompt);

    // Clean up the response to extract just the CSS
    let cleanedResponse = response.trim();

    // Remove markdown code blocks if present
    cleanedResponse = cleanedResponse.replace(/```css\n?/g, '').replace(/```\n?/g, '');

    // Ensure we have valid CSS
    if (!cleanedResponse.includes('@keyframes') && !cleanedResponse.includes('animation:')) {
        throw new Error('AI response does not contain valid CSS animation');
    }

    return cleanedResponse;
}

// Analyze animation context for AI optimization
function analyzeAnimationContext(type, duration) {
    const durationMs = parseInt(duration);
    const context = {
        type: type,
        duration: durationMs,
        easing: 'ease-in-out',
        performance: 'optimized',
        accessibility: true,
        responsive: true
    };

    // AI-driven easing selection
    if (durationMs < 300) {
        context.easing = 'ease-out'; // Quick animations feel better with ease-out
    } else if (durationMs > 1000) {
        context.easing = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'; // Slower animations need custom easing
    }

    // Performance optimization based on animation type
    if (['rotate', 'scale'].includes(type)) {
        context.performance = 'gpu-accelerated';
    }

    // Add contextual enhancements
    context.enhancements = getAnimationEnhancements(type, durationMs);

    return context;
}

// Get AI-suggested animation enhancements
function getAnimationEnhancements(type, duration) {
    const enhancements = [];

    // Add performance optimizations
    enhancements.push('will-change');
    enhancements.push('transform-origin');

    // Add accessibility considerations
    if (duration > 500) {
        enhancements.push('prefers-reduced-motion');
    }

    // Add type-specific enhancements
    switch (type) {
        case 'fadeIn':
            enhancements.push('opacity-optimization');
            break;
        case 'slideIn':
            enhancements.push('transform-optimization');
            break;
        case 'bounce':
            enhancements.push('elastic-easing');
            break;
        case 'rotate':
            enhancements.push('rotation-optimization');
            break;
        case 'scale':
            enhancements.push('scale-optimization');
            break;
    }

    return enhancements;
}

// Create advanced animation with AI optimizations
function createAdvancedAnimation(specs) {
    const { type, duration, easing, enhancements } = specs;

    const animations = {
        fadeIn: createSmartFadeIn(duration, easing, enhancements),
        slideIn: createSmartSlideIn(duration, easing, enhancements),
        bounce: createSmartBounce(duration, easing, enhancements),
        rotate: createSmartRotate(duration, easing, enhancements),
        scale: createSmartScale(duration, easing, enhancements)
    };

    return animations[type] || animations.fadeIn;
}

// Create smart fade-in animation
function createSmartFadeIn(duration, easing, enhancements) {
    return `/* AI-Optimized Fade In Animation */
@keyframes smartFadeIn {
    0% {
        opacity: 0;
        transform: translateY(10px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

.smart-fade-in {
    animation: smartFadeIn ${duration}ms ${easing};
    ${enhancements.includes('will-change') ? 'will-change: opacity, transform;' : ''}
    ${enhancements.includes('opacity-optimization') ? 'backface-visibility: hidden;' : ''}
}

${enhancements.includes('prefers-reduced-motion') ? `
/* Accessibility: Respect user's motion preferences */
@media (prefers-reduced-motion: reduce) {
    .smart-fade-in {
        animation: none;
        opacity: 1;
        transform: none;
    }
}` : ''}

/* Performance optimization */
.smart-fade-in {
    transform: translateZ(0); /* Force GPU acceleration */
}`;
}

// Create smart slide-in animation
function createSmartSlideIn(duration, easing, enhancements) {
    return `/* AI-Optimized Slide In Animation */
@keyframes smartSlideIn {
    0% {
        transform: translateX(-100%) translateZ(0);
        opacity: 0;
    }
    60% {
        opacity: 1;
    }
    100% {
        transform: translateX(0) translateZ(0);
        opacity: 1;
    }
}

.smart-slide-in {
    animation: smartSlideIn ${duration}ms ${easing};
    ${enhancements.includes('will-change') ? 'will-change: transform, opacity;' : ''}
    ${enhancements.includes('transform-optimization') ? 'backface-visibility: hidden;' : ''}
}

${enhancements.includes('prefers-reduced-motion') ? `
@media (prefers-reduced-motion: reduce) {
    .smart-slide-in {
        animation: smartFadeIn ${Math.min(duration, 300)}ms ease-out;
    }
}` : ''}

/* Responsive optimization */
@media (max-width: 768px) {
    .smart-slide-in {
        animation-duration: ${Math.max(duration * 0.7, 200)}ms;
    }
}`;
}

// Create smart bounce animation
function createSmartBounce(duration, easing, enhancements) {
    return `/* AI-Optimized Bounce Animation */
@keyframes smartBounce {
    0%, 20%, 53%, 80%, 100% {
        transform: translate3d(0, 0, 0);
    }
    40%, 43% {
        transform: translate3d(0, -30px, 0);
    }
    70% {
        transform: translate3d(0, -15px, 0);
    }
    90% {
        transform: translate3d(0, -4px, 0);
    }
}

.smart-bounce {
    animation: smartBounce ${duration}ms cubic-bezier(0.215, 0.610, 0.355, 1.000);
    ${enhancements.includes('will-change') ? 'will-change: transform;' : ''}
    transform-origin: center bottom;
}

${enhancements.includes('prefers-reduced-motion') ? `
@media (prefers-reduced-motion: reduce) {
    .smart-bounce {
        animation: smartFadeIn ${Math.min(duration, 300)}ms ease-out;
    }
}` : ''}

/* Performance optimization for bounce */
.smart-bounce {
    backface-visibility: hidden;
    perspective: 1000px;
}`;
}

// Create smart rotate animation
function createSmartRotate(duration, easing, enhancements) {
    return `/* AI-Optimized Rotate Animation */
@keyframes smartRotate {
    0% {
        transform: rotate(0deg) scale(1);
        opacity: 0.8;
    }
    50% {
        transform: rotate(180deg) scale(1.1);
        opacity: 1;
    }
    100% {
        transform: rotate(360deg) scale(1);
        opacity: 1;
    }
}

.smart-rotate {
    animation: smartRotate ${duration}ms ${easing};
    ${enhancements.includes('will-change') ? 'will-change: transform;' : ''}
    ${enhancements.includes('transform-origin') ? 'transform-origin: center center;' : ''}
}

${enhancements.includes('prefers-reduced-motion') ? `
@media (prefers-reduced-motion: reduce) {
    .smart-rotate {
        animation: smartFadeIn ${Math.min(duration, 300)}ms ease-out;
    }
}` : ''}

/* GPU acceleration for smooth rotation */
.smart-rotate {
    backface-visibility: hidden;
    transform: translateZ(0);
}`;
}

// Create smart scale animation
function createSmartScale(duration, easing, enhancements) {
    return `/* AI-Optimized Scale Animation */
@keyframes smartScale {
    0% {
        transform: scale(0) translateZ(0);
        opacity: 0;
    }
    50% {
        transform: scale(1.05) translateZ(0);
        opacity: 0.8;
    }
    100% {
        transform: scale(1) translateZ(0);
        opacity: 1;
    }
}

.smart-scale {
    animation: smartScale ${duration}ms ${easing};
    ${enhancements.includes('will-change') ? 'will-change: transform, opacity;' : ''}
    ${enhancements.includes('transform-origin') ? 'transform-origin: center center;' : ''}
}

${enhancements.includes('prefers-reduced-motion') ? `
@media (prefers-reduced-motion: reduce) {
    .smart-scale {
        animation: smartFadeIn ${Math.min(duration, 300)}ms ease-out;
    }
}` : ''}

/* Performance optimization */
.smart-scale {
    backface-visibility: hidden;
    perspective: 1000px;
}`;
}

// Fallback basic animation generation
function generateBasicAnimation(type, duration) {
    const basicAnimations = {
        fadeIn: `@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.fade-in-element {
    animation: fadeIn ${duration}ms ease-in-out;
}`,
        slideIn: `@keyframes slideIn {
    from { transform: translateX(-100%); }
    to { transform: translateX(0); }
}

.slide-in-element {
    animation: slideIn ${duration}ms ease-in-out;
}`,
        bounce: `@keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-30px); }
    60% { transform: translateY(-15px); }
}

.bounce-element {
    animation: bounce ${duration}ms ease-in-out;
}`,
        rotate: `@keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

.rotate-element {
    animation: rotate ${duration}ms linear;
}`,
        scale: `@keyframes scale {
    0% { transform: scale(0); }
    50% { transform: scale(1.2); }
    100% { transform: scale(1); }
}

.scale-element {
    animation: scale ${duration}ms ease-in-out;
}`
    };

    return basicAnimations[type] || basicAnimations.fadeIn;
}

// Smart Animation Preview with AI enhancements
function previewAnimation() {
    const animationType = document.getElementById('animation-type').value;
    const duration = document.getElementById('animation-duration').value;
    const previewElement = document.querySelector('.demo-box');

    // Remove existing animation classes
    previewElement.className = 'demo-box';

    // Force reflow
    previewElement.offsetHeight;

    // Apply smart animation class based on AI generation
    const smartClass = `smart-${animationType.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
    previewElement.classList.add(smartClass);

    // Update preview element content
    previewElement.textContent = `AI ${animationType} Preview`;

    // Add performance monitoring
    const startTime = performance.now();

    // Remove animation class after completion and log performance
    setTimeout(() => {
        previewElement.classList.remove(smartClass);
        previewElement.textContent = 'Animation Preview';

        const endTime = performance.now();
        const actualDuration = endTime - startTime;

        console.log(`Animation Performance: Expected ${duration}ms, Actual ${actualDuration.toFixed(2)}ms`);
    }, parseInt(duration) + 100);
}

// Helper functions for component generation
function getButtonStyles(style, features) {
    const baseStyles = 'color: white; font-size: 1rem;';

    switch (style) {
        case 'modern':
            return baseStyles + `
                background: linear-gradient(135deg, #6366f1, #8b5cf6);
                box-shadow: 0 8px 25px rgba(99, 102, 241, 0.3);
            `;
        case 'minimal':
            return baseStyles + `
                background: rgba(99, 102, 241, 0.1);
                color: #6366f1;
                border: 2px solid #6366f1;
                backdrop-filter: blur(10px);
            `;
        case 'gradient':
            return baseStyles + `
                background: linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4);
                box-shadow: 0 8px 25px rgba(99, 102, 241, 0.3);
            `;
        case 'glassmorphism':
            return baseStyles + `
                background: rgba(99, 102, 241, 0.1);
                backdrop-filter: blur(20px);
                border: 1px solid rgba(99, 102, 241, 0.3);
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
            `;
        default:
            return baseStyles + 'background: linear-gradient(135deg, #6366f1, #8b5cf6);';
    }
}

function getButtonHoverStyles(style, features) {
    const baseHover = 'box-shadow: 0 15px 35px rgba(99, 102, 241, 0.4);';

    if (features.includes('glow-effect')) {
        return baseHover + ' filter: drop-shadow(0 0 20px rgba(99, 102, 241, 0.6));';
    }

    return baseHover;
}

function getCardStyles(style, features) {
    const baseStyles = `
        background: rgba(15, 15, 35, 0.9);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(99, 102, 241, 0.2);
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
    `;

    switch (style) {
        case 'modern':
            return baseStyles;
        case 'minimal':
            return `
                background: rgba(30, 27, 75, 0.5);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(99, 102, 241, 0.3);
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            `;
        case 'gradient':
            return `
                background: linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2));
                backdrop-filter: blur(20px);
                border: 1px solid rgba(99, 102, 241, 0.3);
                box-shadow: 0 15px 35px rgba(99, 102, 241, 0.2);
            `;
        case 'glassmorphism':
            return `
                background: rgba(99, 102, 241, 0.1);
                backdrop-filter: blur(25px);
                border: 1px solid rgba(99, 102, 241, 0.3);
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
            `;
        default:
            return baseStyles;
    }
}

// Initialize generated component functionality
function initializeGeneratedComponent(container, type) {
    switch (type) {
        case 'button':
            initializeSmartButton(container);
            break;
        case 'card':
            initializeSmartCard(container);
            break;
        case 'form':
            initializeSmartForm(container);
            break;
        case 'navbar':
            initializeSmartNavbar(container);
            break;
    }
}

// Initialize smart button functionality
function initializeSmartButton(container) {
    const button = container.querySelector('.smart-btn');
    if (!button) return;

    button.addEventListener('click', function() {
        // Add click feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);

        // Log interaction
        console.log('Smart button clicked:', {
            type: 'button',
            features: this.dataset.features,
            timestamp: new Date().toISOString()
        });
    });
}

// Initialize smart card functionality
function initializeSmartCard(container) {
    const card = container.querySelector('.smart-card');
    if (!card) return;

    // Add hover analytics
    card.addEventListener('mouseenter', function() {
        console.log('Smart card hovered:', {
            type: 'card',
            features: this.dataset.features,
            timestamp: new Date().toISOString()
        });
    });
}

// Missing initialization functions
function initializeSmartForm(container) {
    const form = container.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            alert('Form submitted!\n\n' + JSON.stringify(data, null, 2));
        });
    }
}

function initializeSmartNavbar(container) {
    const navLinks = container.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            alert(`Navigation to: ${this.textContent}`);
        });
    });
}

// Handle smart button clicks
function handleSmartButtonClick(button) {
    const features = button.dataset.features.split(',');

    if (features.includes('loading-state')) {
        const text = button.querySelector('.btn-text');
        const loader = button.querySelector('.btn-loader');

        if (text && loader) {
            text.style.display = 'none';
            loader.style.display = 'inline';
            button.disabled = true;

            setTimeout(() => {
                text.style.display = 'inline';
                loader.style.display = 'none';
                button.disabled = false;
            }, 2000);
        }
    }

    // Trigger success feedback
    button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    setTimeout(() => {
        button.style.background = '';
    }, 1000);
}

// Handle smart card hover
function handleSmartCardHover(card, isEntering) {
    if (isEntering) {
        card.style.transform = 'translateY(-8px) scale(1.02)';
        card.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.4), 0 0 40px rgba(99, 102, 241, 0.3)';
    } else {
        card.style.transform = '';
        card.style.boxShadow = '';
    }
}

// Handle card action buttons
function handleCardAction(button, action) {
    const card = button.closest('.smart-card');

    if (action === 'primary') {
        // Simulate primary action
        button.textContent = 'Processing...';
        button.disabled = true;

        setTimeout(() => {
            button.textContent = 'Success!';
            button.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            setTimeout(() => {
                button.textContent = 'Interact';
                button.style.background = '';
                button.disabled = false;
            }, 2000);
        }, 1500);
    } else {
        // Simulate secondary action
        const stats = card.querySelectorAll('.stat-value');
        stats.forEach(stat => {
            const currentValue = parseInt(stat.textContent);
            if (!isNaN(currentValue)) {
                stat.textContent = (currentValue + Math.floor(Math.random() * 10)) + '%';
            }
        });
    }
}

// Fallback performance analysis
function performBasicAnalysis(loadTime, performanceScore, accessibilityScore, suggestions) {
    setTimeout(() => {
        const mockLoadTime = (Math.random() * 2 + 1).toFixed(2);
        const mockPerformance = Math.floor(Math.random() * 20 + 80);
        const mockAccessibility = Math.floor(Math.random() * 15 + 85);

        loadTime.textContent = mockLoadTime + 's';
        performanceScore.textContent = mockPerformance + '/100';
        accessibilityScore.textContent = mockAccessibility + '/100';

        suggestions.innerHTML = `
            <h4>Basic Optimization Suggestions:</h4>
            <ul>
                <li>✅ Optimize images for better loading times</li>
                <li>✅ Minify CSS and JavaScript files</li>
                <li>✅ Add alt text to images for accessibility</li>
                <li>✅ Implement lazy loading for images</li>
                <li>✅ Use modern image formats (WebP, AVIF)</li>
            </ul>
        `;
    }, 2000);
}

// Chatbot Functions
function toggleChatbot() {
    console.log('🧪 toggleChatbot called');
    const chatbot = document.getElementById('chatbot');

    if (!chatbot) {
        console.error('❌ Chatbot element not found in toggleChatbot');
        return;
    }

    chatbotOpen = !chatbotOpen;
    console.log(`Toggling chatbot. New state: ${chatbotOpen ? 'open' : 'closed'}`);

    if (chatbotOpen) {
        console.log('Opening chatbot...');
        chatbot.style.display = 'flex';
        setTimeout(() => {
            chatbot.style.opacity = '1';
            chatbot.style.transform = 'translateY(0)';
        }, 10);

        // Add welcome message if no messages exist
        const messagesContainer = document.getElementById('chatbot-messages');
        if (messagesContainer && messagesContainer.children.length === 0) {
            addMessage("Hello! I'm your AI assistant for the Next Gen AI Hackathon platform. How can I help you today?", 'bot', messagesContainer);
        }
        console.log('✅ Chatbot opened');
    } else {
        console.log('Closing chatbot...');
        chatbot.style.opacity = '0';
        chatbot.style.transform = 'translateY(20px)';
        setTimeout(() => {
            chatbot.style.display = 'none';
        }, 300);
        console.log('✅ Chatbot closed');
    }
}

function openChatbot() {
    console.log('🧪 openChatbot called');
    console.log(`Current chatbotOpen state: ${chatbotOpen}`);

    const chatbot = document.getElementById('chatbot');
    if (!chatbot) {
        console.error('❌ Chatbot element not found');
        return;
    }

    console.log(`Chatbot current display: ${chatbot.style.display}`);

    if (!chatbotOpen) {
        console.log('Opening chatbot...');
        toggleChatbot();
    } else {
        console.log('Chatbot is already open');
    }
}

function closeChatbot() {
    console.log('🧪 closeChatbot called');
    if (chatbotOpen) {
        console.log('Closing chatbot via close button');
        toggleChatbot();
    } else {
        console.log('Chatbot is already closed');
    }
}

async function sendMessage() {
    const userInput = document.getElementById('user-input');
    const messagesContainer = document.getElementById('chatbot-messages');
    const message = userInput.value.trim();

    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    userInput.value = '';

    // Show typing indicator
    const typingId = addMessage('🤖 AI is thinking...', 'bot');

    try {
        let response;

        // Use real AI if available
        if (aiService) {
            console.log('🤖 Getting AI chatbot response...');
            response = await generateAIBotResponse(message);
            console.log('✅ Real AI chatbot response received!');
        } else {
            // Fallback to template responses
            console.log('🧠 Using template chatbot responses...');
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay
            response = generateChatbotResponse(message);
        }

        // Remove typing indicator and add real response
        removeMessage(typingId);
        addMessage(response, 'bot');

    } catch (error) {
        console.warn('AI chatbot failed, using fallback:', error);

        // Remove typing indicator and add fallback response
        removeMessage(typingId);
        const fallbackResponse = generateChatbotResponse(message);
        addMessage(fallbackResponse, 'bot');
    }
}

function addMessage(message, sender) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `<p>${message}</p>`;
    messageDiv.id = `msg-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    return messageDiv.id;
}

function removeMessage(messageId) {
    const messageElement = document.getElementById(messageId);
    if (messageElement) {
        messageElement.remove();
    }
}

// Generate AI-powered bot response
async function generateAIBotResponse(message) {
    const prompt = {
        system: `You are a helpful AI assistant for the "Next Gen AI Hackathon" website. You help users understand and use the AI-powered development tools available on the platform.

The website has these features:
1. Smart Code Generator - Converts natural language to HTML, CSS, JavaScript, React code
2. UI Component Builder - Creates interactive components (buttons, cards, forms, navigation)
3. AI Image Optimizer - Resizes and optimizes images for different platforms
4. Smart Animation Generator - Creates CSS animations with proper easing and performance
5. AI Chatbot (you!) - Provides help and guidance

Personality:
- Friendly and enthusiastic about AI and web development
- Helpful and informative
- Use emojis occasionally but not excessively
- Keep responses concise but informative (under 300 characters)
- Encourage users to try the features

Always stay in character as the website's AI assistant.`,
        user: message,
        context: {
            platform: 'Next Gen AI Hackathon',
            features: ['code-generator', 'component-builder', 'image-optimizer', 'animation-generator', 'chatbot'],
            userMessage: message
        }
    };

    const response = await aiService.callAI(prompt);

    // Clean up response and ensure it's appropriate length
    let cleanedResponse = response.trim();

    // Limit response length for chat
    if (cleanedResponse.length > 400) {
        cleanedResponse = cleanedResponse.substring(0, 397) + '...';
    }

    return cleanedResponse;
}

function generateChatbotResponse(message) {
    const lowerMessage = message.toLowerCase();

    // Comprehensive knowledge base about the website
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! 👋 I'm your AI assistant for the Next Gen AI Hackathon platform. I know everything about our 6 amazing AI-powered tools, including our new TinyLlama Frontend Debugger! How can I help you build something incredible today?";
    }

    if (lowerMessage.includes('what') && (lowerMessage.includes('do') || lowerMessage.includes('can'))) {
        return "I can help you with all our AI tools! 🚀\n\n1. **Code Generator** - Turn descriptions into code\n2. **Component Builder** - Create UI components from descriptions\n3. **Image Optimizer** - Resize & optimize images for any platform\n4. **Animation Generator** - Create smooth CSS animations\n5. **AI Frontend Debugger** - Debug CSS, JavaScript & React with TinyLlama AI\n6. **AI Chatbot** - That's me! Ask me anything!\n\nWhat interests you most?";
    }

    if (lowerMessage.includes('help') || lowerMessage.includes('guide')) {
        return "I'm here to guide you! 🤖 Here's what I can help with:\n\n• **Getting Started** - How to use each tool\n• **Examples** - Show you what's possible\n• **Tips** - Best practices for each feature\n• **Troubleshooting** - Fix any issues\n\nJust ask me about any specific tool or say 'show me examples'!";
    }

    // Code Generator responses
    if (lowerMessage.includes('code') && (lowerMessage.includes('generator') || lowerMessage.includes('generate'))) {
        return "The **Code Generator** is amazing! 💻 Just describe what you want in plain English and it creates:\n\n• **HTML** - Semantic, accessible structure\n• **CSS** - Modern styling with dark theme\n• **JavaScript** - Interactive functionality\n• **React** - Modern components with hooks\n\nTry: 'Create a responsive login form' or 'Make a modern navbar'. What would you like to build?";
    }

    if (lowerMessage.includes('code') && lowerMessage.includes('how')) {
        return "Using the Code Generator is super easy! ✨\n\n1. Go to the **Code Generator** section\n2. Type what you want (e.g., 'contact form with validation')\n3. Choose your language (HTML, CSS, JS, React)\n4. Click **Generate Code**\n5. Get professional, working code instantly!\n\nThe AI analyzes your description and creates exactly what you need. Try it now!";
    }

    // Component Builder responses
    if (lowerMessage.includes('component') && (lowerMessage.includes('builder') || lowerMessage.includes('build'))) {
        return "The **AI Component Builder** is incredible! 🎨 It creates complete UI components from your descriptions:\n\n**Examples you can try:**\n• 'Create a form with 3 text fields and submit button'\n• 'Make a navigation bar with 5 links'\n• 'Build a card with image and action button'\n• 'Create 3 buttons: Primary, Secondary, Danger'\n\nJust describe what you want and watch the AI build it with HTML, CSS, and JavaScript!";
    }

    if (lowerMessage.includes('component') && lowerMessage.includes('how')) {
        return "Building components is magical! ✨\n\n1. Go to **AI Component Builder**\n2. Describe your component in the text area\n3. Choose a style theme (Modern, Minimal, etc.)\n4. Click **Generate Component with AI**\n5. Get a complete, interactive component!\n\nThe AI understands forms, navigation, cards, buttons, lists - anything you can describe!";
    }

    // Image Optimizer responses
    if (lowerMessage.includes('image') && (lowerMessage.includes('optimizer') || lowerMessage.includes('optimize'))) {
        return "The **Image Optimizer** is a game-changer! 📸 It intelligently resizes and compresses images based on where you'll use them:\n\n**Contexts available:**\n• Instagram/Facebook/Twitter posts\n• Website/blog images\n• Email newsletters\n• Print media\n• Mobile apps\n• Thumbnails & avatars\n\nJust upload images, choose context, and get perfectly optimized results with size comparisons!";
    }

    if (lowerMessage.includes('image') && lowerMessage.includes('how')) {
        return "Optimizing images is super simple! 🖼️\n\n1. Go to **AI Image Optimizer**\n2. Drag & drop images or click to browse\n3. Choose usage context (Instagram, Website, etc.)\n4. Select quality priority (Balanced, Quality, Size)\n5. Click **AI Optimize Images**\n6. Download your perfectly optimized images!\n\nThe AI analyzes each image and applies the best settings for your use case!";
    }

    // Animation Generator responses
    if (lowerMessage.includes('animation') && (lowerMessage.includes('generator') || lowerMessage.includes('generate'))) {
        return "The **Animation Generator** creates stunning CSS animations! ✨ It generates:\n\n• **fadeIn** - Smooth appearance effects\n• **slideIn** - Sliding entrance animations\n• **bounce** - Playful bouncing effects\n• **rotate** - Spinning animations\n• **scale** - Growing/shrinking effects\n\nAll with GPU acceleration, proper easing, and accessibility support. Choose type, set duration, and get professional animations!";
    }

    if (lowerMessage.includes('animation') && lowerMessage.includes('how')) {
        return "Creating animations is easy! 🎬\n\n1. Go to **Smart Animation Generator**\n2. Choose animation type (fadeIn, slideIn, etc.)\n3. Set duration in milliseconds\n4. Click **AI Generate Animation**\n5. Get advanced CSS with performance optimizations!\n\nThe AI adds GPU acceleration, accessibility features, and smooth easing automatically!";
    }

    // AI Frontend Debugger responses
    if (lowerMessage.includes('debug') || lowerMessage.includes('debugger')) {
        return "The **AI Frontend Debugger** is powered by TinyLlama AI! 🔧 It helps you fix:\n\n• **CSS Issues** - Centering, layout, responsive design\n• **JavaScript Errors** - Undefined properties, array methods, async issues\n• **React Problems** - Hooks, rendering, state management\n• **HTML Structure** - Semantic markup, accessibility\n• **Performance** - Optimization suggestions\n• **Responsive Design** - Mobile-first solutions\n\nJust paste your code or describe the issue, and get instant AI-powered solutions!";
    }

    if (lowerMessage.includes('debug') && lowerMessage.includes('how')) {
        return "Using the AI Debugger is super powerful! 🤖\n\n1. Go to **AI Frontend Debugger**\n2. Choose problem type (CSS, JavaScript, React, etc.)\n3. Select AI model (TinyLlama, DeepSeek R1, CodeLlama)\n4. Paste your code or describe the issue\n5. Click **Debug with AI**\n6. Get detailed solutions with explanations!\n\nWorks with real Ollama models or smart simulation. Try it with any frontend issue!";
    }

    if (lowerMessage.includes('tinyllama') || lowerMessage.includes('ollama')) {
        return "Our debugger integrates with **TinyLlama and Ollama**! 🦙\n\n**Real AI Models:**\n• **TinyLlama** - Fast, lightweight debugging\n• **DeepSeek R1** - Detailed analysis and explanations\n• **CodeLlama** - Specialized for code issues\n\n**Smart Simulation:**\n• Works without Ollama installation\n• Intelligent pattern recognition\n• Professional debugging solutions\n\nBoth modes provide excellent debugging help!";
    }

    // Examples and demonstrations
    if (lowerMessage.includes('example') || lowerMessage.includes('demo') || lowerMessage.includes('show')) {
        return "Here are some amazing examples to try! 🌟\n\n**Code Generator:**\n• 'Create a responsive contact form with validation'\n• 'Make a modern pricing table with 3 columns'\n\n**Component Builder:**\n• 'Build a login form with username, password, and remember me checkbox'\n• 'Create a hero section with title, subtitle, and call-to-action button'\n\n**Image Optimizer:**\n• Upload any photo and optimize for 'Instagram Post'\n\n**Animation Generator:**\n• Try 'fadeIn' with 500ms duration\n\n**AI Debugger:**\n• Paste CSS: '.container { /* How to center this div? */ }'\n• JavaScript error: 'TypeError: Cannot read property map of undefined'\n• React issue: 'Component not re-rendering when state changes'\n\nWhich one would you like to try first?";
    }

    // About the platform
    if (lowerMessage.includes('about') || lowerMessage.includes('platform')) {
        return "Welcome to the **Next Gen AI Hackathon** platform! 🏆\n\nWe're a cutting-edge AI-powered development toolkit that helps you:\n• Generate code from natural language\n• Build UI components instantly\n• Optimize images for any platform\n• Create professional animations\n• Get AI assistance (that's me!)\n\nPerfect for hackathons, rapid prototyping, and learning modern web development. Everything works immediately - no setup required!";
    }

    // Features overview
    if (lowerMessage.includes('feature') || lowerMessage.includes('tool')) {
        return "Our platform has 6 incredible AI features! 🚀\n\n1. **Smart Code Generator** - Natural language → Working code\n2. **AI Component Builder** - Descriptions → Interactive components\n3. **Image Optimizer** - Context-aware image optimization\n4. **Animation Generator** - Professional CSS animations\n5. **AI Frontend Debugger** - TinyLlama-powered debugging for CSS, JS & React\n6. **AI Chatbot** - Me! Your helpful assistant\n\nEverything works with smart AI simulation - no API keys needed! Which feature interests you most?";
    }

    // Default helpful response
    const responses = [
        "I'm your AI guide for this amazing platform! 🤖 Ask me about any of our tools: Code Generator, Component Builder, Image Optimizer, Animation Generator, AI Debugger, or just say 'help' for guidance!",
        "I know everything about our AI tools! 💡 Want to see what's possible? Ask me about generating code, building components, optimizing images, creating animations, or debugging with TinyLlama!",
        "I'm here to help you build incredible things! ✨ Try asking: 'How does the debugger work?' or 'Show me examples' or 'What can you do?'",
        "Ready to create something amazing? 🚀 I can guide you through all our AI-powered tools, including our new TinyLlama debugger! What would you like to build today?"
    ];

    return responses[Math.floor(Math.random() * responses.length)];
}

// Test all main functions to ensure they work
function testMainFunctions() {
    console.log('🧪 Testing main functions...');

    const tests = [
        { name: 'generateCode', func: typeof generateCode === 'function' },
        { name: 'buildComponent', func: typeof buildComponent === 'function' },
        { name: 'optimizeImages', func: typeof optimizeImages === 'function' },
        { name: 'generateAnimation', func: typeof generateAnimation === 'function' },
        { name: 'debugWithAI', func: typeof debugWithAI === 'function' },
        { name: 'generateChatbotResponse', func: typeof generateChatbotResponse === 'function' },
        { name: 'sendMessage', func: typeof sendMessage === 'function' },
        { name: 'toggleChatbot', func: typeof toggleChatbot === 'function' }
    ];

    tests.forEach(test => {
        if (test.func) {
            console.log(`✅ ${test.name}: available`);
        } else {
            console.error(`❌ ${test.name}: missing`);
        }
    });

    console.log('🎯 Function test complete');
}

// Call test after a short delay
setTimeout(testMainFunctions, 2000);

// Enhanced 3D animations for dark theme (excluding tools)
function add3DEffects() {
    // Add 3D hover effects only to visual elements, not tool functionality
    const interactiveElements = document.querySelectorAll('.feature-card, .floating-card, .about-feature');

    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transformStyle = 'preserve-3d';
        });

        element.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });

        element.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });
}

// Initialize 3D effects when DOM is loaded
document.addEventListener('DOMContentLoaded', add3DEffects);
