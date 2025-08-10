// AI Configuration and Integration Guide
// FREE AI APIs for Next Gen AI Hackathon Website

// =============================================================================
// FREE AI API CONFIGURATION (RECOMMENDED ORDER)
// =============================================================================

const AI_CONFIG = {
    // 🏆 Google Gemini (BEST FREE OPTION)
    // Free: 15 requests/minute, 1M tokens/day
    // Get free API key: https://makersuite.google.com/
    gemini: {
        apiKey: 'your-gemini-api-key-here', // Add your API key here to enable real AI
        baseURL: 'https://generativelanguage.googleapis.com/v1beta',
        model: 'gemini-1.5-flash', // Fast and free model
        maxTokens: 2048,
        temperature: 0.7
    },

    // ⚡ Groq (FASTEST FREE OPTION)
    // Free: 14,400 tokens/day, extremely fast
    // Get free API key: https://console.groq.com/
    groq: {
        apiKey: 'your-groq-api-key-here', // FREE API KEY
        baseURL: 'https://api.groq.com/openai/v1',
        model: 'llama-3.1-8b-instant', // Fast Llama model
        maxTokens: 2048,
        temperature: 0.7
    },

    // 🤗 Hugging Face (FLEXIBLE FREE OPTION)
    // Free: 1,000 requests/month per model
    // Get free API key: https://huggingface.co/settings/tokens
    huggingface: {
        apiKey: 'your-hf-api-key-here', // FREE API KEY
        baseURL: 'https://api-inference.huggingface.co/models',
        model: 'codellama/CodeLlama-7b-Instruct-hf', // Code-specific model
        maxTokens: 2048
    },

    // 🔒 Ollama with TinyLlama (100% FREE & PRIVATE)
    // Completely free, runs locally, no API key needed
    // Install: https://ollama.ai/
    ollama: {
        baseURL: 'http://localhost:11434', // Local server
        model: 'tinyllama', // Fast and lightweight for code generation
        // Alternative models you can try:
        // model: 'codellama:7b',    // Better for complex code (larger)
        // model: 'tinyllama:1.1b',  // Even smaller/faster
        maxTokens: 2048
    },

    // 💰 Paid Options (for reference)
    openai: {
        apiKey: 'your-openai-api-key-here', // PAID
        baseURL: 'https://api.openai.com/v1',
        model: 'gpt-4o-mini', // Cheapest GPT-4 model
        maxTokens: 2000,
        temperature: 0.7
    },

    anthropic: {
        apiKey: 'your-anthropic-api-key-here', // PAID
        baseURL: 'https://api.anthropic.com/v1',
        model: 'claude-3-haiku-20240307', // Cheapest Claude model
        maxTokens: 2000
    }
};

// =============================================================================
// AI SERVICE IMPLEMENTATIONS
// =============================================================================

class AIService {
    constructor(provider = 'openai') {
        this.provider = provider;
        this.config = AI_CONFIG[provider];
    }

    // Generate code using AI
    async generateCode(description, language) {
        const prompt = this.createCodePrompt(description, language);
        
        try {
            switch (this.provider) {
                case 'openai':
                    return await this.callOpenAI(prompt);
                case 'anthropic':
                    return await this.callAnthropic(prompt);
                case 'gemini':
                    return await this.callGemini(prompt);
                case 'local':
                    return await this.callLocalAI(prompt);
                default:
                    throw new Error(`Unsupported AI provider: ${this.provider}`);
            }
        } catch (error) {
            console.error('AI Code Generation Error:', error);
            throw error;
        }
    }

    // Generate UI components using AI
    async generateComponent(type, style, requirements) {
        const prompt = this.createComponentPrompt(type, style, requirements);
        return await this.generateCode(prompt, 'html');
    }

    // Analyze performance using AI
    async analyzePerformance(metrics) {
        const prompt = this.createPerformancePrompt(metrics);
        
        try {
            const response = await this.callAI(prompt);
            return this.parsePerformanceResponse(response);
        } catch (error) {
            console.error('AI Performance Analysis Error:', error);
            throw error;
        }
    }

    // Generate animations using AI
    async generateAnimation(type, duration, context) {
        const prompt = this.createAnimationPrompt(type, duration, context);
        return await this.generateCode(prompt, 'css');
    }

    // Create code generation prompt
    createCodePrompt(description, language) {
        return {
            system: `You are an expert ${language} developer. Generate clean, modern, and functional code based on user descriptions. Follow best practices, include comments, and ensure accessibility.`,
            user: `Create ${language} code for: ${description}
            
Requirements:
- Use modern syntax and best practices
- Include proper error handling
- Ensure accessibility compliance
- Make it responsive for mobile devices
- Add helpful comments
- Use semantic HTML elements
- Follow current web standards`,
            context: {
                language: language,
                description: description,
                timestamp: new Date().toISOString()
            }
        };
    }

    // Create component generation prompt
    createComponentPrompt(type, style, requirements) {
        return {
            system: `You are a UI/UX expert specializing in modern web components. Generate HTML, CSS, and JavaScript for interactive components.`,
            user: `Create a ${type} component with ${style} styling.
            
Requirements: ${requirements.join(', ')}
            
Please provide:
1. Semantic HTML structure
2. Modern CSS with dark theme
3. Interactive JavaScript functionality
4. Accessibility features (ARIA labels, keyboard navigation)
5. Responsive design
6. Performance optimizations`,
            context: {
                type: type,
                style: style,
                requirements: requirements
            }
        };
    }

    // Create performance analysis prompt
    createPerformancePrompt(metrics) {
        return {
            system: `You are a web performance expert. Analyze the provided metrics and suggest specific optimizations.`,
            user: `Analyze these performance metrics and provide actionable optimization suggestions:
            
Metrics:
- DOM Elements: ${metrics.domElements}
- CSS Rules: ${metrics.cssRules}
- JavaScript Files: ${metrics.jsFiles}
- Images: ${metrics.images}
- Load Time: ${metrics.loadTime}ms
- Performance Score: ${metrics.performanceScore}/100
- Accessibility Score: ${metrics.accessibilityScore}/100

Please provide:
1. Priority-ranked optimization suggestions
2. Expected performance impact for each suggestion
3. Implementation difficulty (Easy/Medium/Hard)
4. Specific code examples where applicable`,
            context: {
                metrics: metrics,
                timestamp: new Date().toISOString()
            }
        };
    }

    // Create animation generation prompt
    createAnimationPrompt(type, duration, context) {
        return {
            system: `You are a CSS animation expert. Create smooth, performant animations with proper accessibility considerations.`,
            user: `Create a ${type} animation with ${duration}ms duration.
            
Context: ${JSON.stringify(context)}
            
Requirements:
- Smooth 60fps performance
- GPU acceleration where appropriate
- Accessibility (prefers-reduced-motion)
- Cross-browser compatibility
- Proper easing functions
- Performance optimizations (will-change, transform3d)`,
            context: {
                type: type,
                duration: duration,
                context: context
            }
        };
    }

    // Call OpenAI API
    async callOpenAI(prompt) {
        const response = await fetch(`${this.config.baseURL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.config.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: this.config.model,
                messages: [
                    { role: 'system', content: prompt.system },
                    { role: 'user', content: prompt.user }
                ],
                max_tokens: this.config.maxTokens,
                temperature: this.config.temperature
            })
        });

        if (!response.ok) {
            throw new Error(`OpenAI API error: ${response.statusText}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    }

    // Call Anthropic Claude API
    async callAnthropic(prompt) {
        const response = await fetch(`${this.config.baseURL}/messages`, {
            method: 'POST',
            headers: {
                'x-api-key': this.config.apiKey,
                'Content-Type': 'application/json',
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: this.config.model,
                max_tokens: this.config.maxTokens,
                messages: [
                    { role: 'user', content: `${prompt.system}\n\n${prompt.user}` }
                ]
            })
        });

        if (!response.ok) {
            throw new Error(`Anthropic API error: ${response.statusText}`);
        }

        const data = await response.json();
        return data.content[0].text;
    }

    // Call Google Gemini API (FREE)
    async callGemini(prompt) {
        const response = await fetch(`${this.config.baseURL}/models/${this.config.model}:generateContent?key=${this.config.apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `${prompt.system}\n\n${prompt.user}`
                    }]
                }],
                generationConfig: {
                    maxOutputTokens: this.config.maxTokens,
                    temperature: this.config.temperature || 0.7
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Gemini API error: ${response.statusText} - ${errorText}`);
        }

        const data = await response.json();
        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
            throw new Error('Invalid Gemini API response format');
        }
        return data.candidates[0].content.parts[0].text;
    }

    // Call Groq API (FREE & FAST)
    async callGroq(prompt) {
        const response = await fetch(`${this.config.baseURL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.config.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: this.config.model,
                messages: [
                    { role: 'system', content: prompt.system },
                    { role: 'user', content: prompt.user }
                ],
                max_tokens: this.config.maxTokens,
                temperature: this.config.temperature
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Groq API error: ${response.statusText} - ${errorText}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    }

    // Call Hugging Face API (FREE)
    async callHuggingFace(prompt) {
        const response = await fetch(`${this.config.baseURL}/${this.config.model}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.config.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                inputs: `${prompt.system}\n\n${prompt.user}`,
                parameters: {
                    max_new_tokens: this.config.maxTokens,
                    temperature: 0.7,
                    return_full_text: false
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Hugging Face API error: ${response.statusText} - ${errorText}`);
        }

        const data = await response.json();
        if (Array.isArray(data) && data[0] && data[0].generated_text) {
            return data[0].generated_text;
        }
        throw new Error('Invalid Hugging Face API response format');
    }

    // Call Ollama API (100% FREE & LOCAL) - Optimized for TinyLlama
    async callOllama(prompt) {
        // Enhanced prompt formatting for better code generation
        const enhancedPrompt = this.formatPromptForTinyLlama(prompt);

        const response = await fetch(`${this.config.baseURL}/api/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: this.config.model,
                prompt: enhancedPrompt,
                stream: false,
                options: {
                    num_predict: this.config.maxTokens,
                    temperature: 0.7,
                    top_p: 0.9,
                    top_k: 40,
                    repeat_penalty: 1.1
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Ollama API error: ${response.statusText} - ${errorText}`);
        }

        const data = await response.json();
        return this.cleanTinyLlamaResponse(data.response);
    }

    // Format prompt specifically for TinyLlama's strengths
    formatPromptForTinyLlama(prompt) {
        const context = prompt.context || {};

        if (context.language) {
            // Code generation prompt
            return `### Instruction: You are a helpful coding assistant. Generate clean, working ${context.language} code.

### Task: ${prompt.user}

### Requirements:
- Write only the code, no explanations
- Use modern syntax and best practices
- Make it functional and complete
- Include proper indentation

### Code:`;
        } else {
            // General prompt
            return `### Instruction: ${prompt.system}

### Question: ${prompt.user}

### Answer:`;
        }
    }

    // Clean up TinyLlama response
    cleanTinyLlamaResponse(response) {
        // Remove common TinyLlama artifacts
        let cleaned = response
            .replace(/### Instruction:.*?### Code:/gs, '')
            .replace(/### Question:.*?### Answer:/gs, '')
            .replace(/```[\w]*\n?/g, '')
            .replace(/```\n?/g, '')
            .trim();

        // Remove any trailing explanations after code
        const lines = cleaned.split('\n');
        let codeEndIndex = lines.length;

        for (let i = lines.length - 1; i >= 0; i--) {
            const line = lines[i].trim();
            if (line.startsWith('//') || line.startsWith('/*') ||
                line.includes('explanation') || line.includes('This code')) {
                codeEndIndex = i;
            } else if (line.length > 0) {
                break;
            }
        }

        return lines.slice(0, codeEndIndex).join('\n').trim();
    }

    // Call Local AI (Ollama)
    async callLocalAI(prompt) {
        const response = await fetch(`${this.config.baseURL}/api/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: this.config.model,
                prompt: `${prompt.system}\n\n${prompt.user}`,
                stream: false
            })
        });

        if (!response.ok) {
            throw new Error(`Local AI error: ${response.statusText}`);
        }

        const data = await response.json();
        return data.response;
    }

    // Generic AI call method
    async callAI(prompt) {
        switch (this.provider) {
            case 'gemini':
                return await this.callGemini(prompt);
            case 'groq':
                return await this.callGroq(prompt);
            case 'huggingface':
                return await this.callHuggingFace(prompt);
            case 'ollama':
                return await this.callOllama(prompt);
            case 'openai':
                return await this.callOpenAI(prompt);
            case 'anthropic':
                return await this.callAnthropic(prompt);
            case 'local':
                return await this.callLocalAI(prompt);
            default:
                throw new Error(`Unsupported AI provider: ${this.provider}`);
        }
    }

    // Parse performance analysis response
    parsePerformanceResponse(response) {
        try {
            // Extract structured data from AI response
            const suggestions = [];
            const lines = response.split('\n');
            
            lines.forEach(line => {
                if (line.includes('Priority:') || line.includes('Impact:')) {
                    // Parse AI suggestions into structured format
                    suggestions.push({
                        title: line.trim(),
                        priority: 'medium',
                        impact: 'Medium performance improvement'
                    });
                }
            });

            return {
                suggestions: suggestions,
                rawResponse: response
            };
        } catch (error) {
            console.error('Error parsing AI response:', error);
            return {
                suggestions: [],
                rawResponse: response
            };
        }
    }
}

// =============================================================================
// INTEGRATION EXAMPLES
// =============================================================================

// Example: Initialize AI service
const aiService = new AIService('openai'); // or 'anthropic', 'gemini', 'local'

// Example: Generate code with AI
async function generateCodeWithRealAI(description, language) {
    try {
        const code = await aiService.generateCode(description, language);
        return code;
    } catch (error) {
        console.error('Real AI generation failed, using fallback:', error);
        // Fallback to template-based generation
        return simulateCodeGeneration(description, language);
    }
}

// Example: Generate component with AI
async function generateComponentWithRealAI(type, style) {
    try {
        const requirements = ['responsive', 'accessible', 'interactive', 'dark-theme'];
        const component = await aiService.generateComponent(type, style, requirements);
        return component;
    } catch (error) {
        console.error('Real AI component generation failed:', error);
        return createComponent(type, style);
    }
}

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AIService, AI_CONFIG };
} else if (typeof window !== 'undefined') {
    window.AIService = AIService;
    window.AI_CONFIG = AI_CONFIG;
}
