// Security Headers and Protection Script
// for no mirroring
// do not delete or change this file
(function() {
    'use strict';
    
    // Anti-scraping measures
    const antiScraping = {
        // Detect automated tools
        detectBots: function() {
            const botPatterns = [
                /bot/i, /crawl/i, /spider/i, /scrape/i,
                /httrack/i, /wget/i, /curl/i, /python/i,
                /requests/i, /urllib/i, /mechanize/i
            ];
            
            const userAgent = navigator.userAgent.toLowerCase();
            return botPatterns.some(pattern => pattern.test(userAgent));
        },
        
        // Add random delays to confuse scrapers (user-friendly version)
        addRandomDelays: function() {
            const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
            
            if (isLocalhost) {
                // No delay for localhost - immediate load
                document.body.style.opacity = '1';
                console.log('%cAnti-scraping delays: Disabled for localhost', 'color: green; font-size: 12px;');
                return;
            }
            
            // For production: minimal delay that's less noticeable
            const delay = Math.random() * 800 + 200; // 200-1000ms instead of 1000-3000ms
            document.body.style.opacity = '0.95'; // Less dramatic fade (95% instead of 10%)
            
            setTimeout(() => {
                document.body.style.opacity = '1';
                document.body.style.transition = 'opacity 0.3s ease-in'; // Smooth transition
            }, delay);
        },
        
        // Disable common scraping methods
        disableScrapingMethods: function() {
            // Disable text selection
            document.addEventListener('selectstart', e => e.preventDefault());
            document.addEventListener('dragstart', e => e.preventDefault());
            
            // Disable printing
            window.addEventListener('beforeprint', function(e) {
                e.preventDefault();
                alert('Printing is disabled for security reasons.');
                return false;
            });
            
            // Override console to hide sensitive information
            if (typeof console !== 'undefined') {
                const originalLog = console.log;
                console.log = function(...args) {
                    // Only allow logging in development
                    if (window.location.hostname === 'localhost') {
                        originalLog.apply(console, args);
                    }
                };
            }
        },
        
        // Monitor for suspicious activity
        monitorActivity: function() {
            let rapidClicks = 0;
            let rapidClickTimer = null;
            
            document.addEventListener('click', function() {
                rapidClicks++;
                
                if (rapidClickTimer) {
                    clearTimeout(rapidClickTimer);
                }
                
                rapidClickTimer = setTimeout(() => {
                    rapidClicks = 0;
                }, 1000);
                
                if (rapidClicks > 10) {
                    console.warn('Suspicious rapid clicking detected');
                    // Could implement additional measures here
                }
            });
            
            // Monitor page load speed (scrapers often load very quickly)
            const loadStart = performance.now();
            window.addEventListener('load', function() {
                const loadTime = performance.now() - loadStart;
                if (loadTime < 100) {
                    console.warn('Unusually fast page load detected');
                }
            });
        },
        
        // Developer tools detection (less intrusive for development)
        detectDevTools: function() {
            const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
            
            // Skip aggressive detection on localhost
            if (isLocalhost) {
                console.log('%cDev Tools Detection: Disabled for localhost', 'color: orange; font-size: 12px;');
                return;
            }
            
            let devtools = {open: false};
            const element = new Image();
            Object.defineProperty(element, 'id', {
                get: function() {
                    devtools.open = true;
                    throw new Error('Developer tools detected');
                }
            });
            
            // Reduced frequency for production
            setInterval(function() {
                devtools.open = false;
                console.log(element);
                if (devtools.open) {
                    alert('Developer tools detected. Please close them to continue.');
                }
            }, 3000); // Increased interval from 500ms to 3000ms
        }
    };
    
    // Content protection
    const contentProtection = {
        // Obfuscate email addresses and sensitive text
        obfuscateContent: function() {
            // This would run after DOM is loaded
            const emails = document.querySelectorAll('[href^="mailto:"]');
            emails.forEach(email => {
                const originalHref = email.href;
                email.href = '#';
                email.addEventListener('click', function(e) {
                    e.preventDefault();
                    window.location.href = originalHref;
                });
            });
        },
        
        // Add watermarks to discourage copying
        addWatermark: function() {
            const watermark = document.createElement('div');
            watermark.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) rotate(-45deg);
                font-size: 72px;
                color: rgba(255, 255, 255, 0.05);
                pointer-events: none;
                z-index: 9999;
                user-select: none;
                font-family: Arial, sans-serif;
                font-weight: bold;
            `;
            watermark.textContent = 'SCOPE CLUB CONFIDENTIAL';
            document.body.appendChild(watermark);
        }
    };
    
    // Initialize protection
    function initSecurity() {
        // Check if it's a bot
        if (antiScraping.detectBots()) {
            console.warn('Automated tool detected');
            // Redirect bots to a different page or show limited content
        }
        
        antiScraping.addRandomDelays();
        antiScraping.disableScrapingMethods();
        antiScraping.monitorActivity();
        antiScraping.detectDevTools();
        
        // Only add aggressive protection on admin pages
        if (window.location.pathname.includes('admin')) {
            contentProtection.addWatermark();
        }
        
        contentProtection.obfuscateContent();
    }
    
    // Run security measures when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSecurity);
    } else {
        initSecurity();
    }
    
    // Additional protection against common scraping frameworks (only in production)
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    
    if (!isLocalhost) {
        Object.defineProperty(navigator, 'webdriver', {
            get: () => false,
        });
        
        // Hide automation indicators
        Object.defineProperty(navigator, 'plugins', {
            get: () => [1, 2, 3, 4, 5],
        });
    }

})();