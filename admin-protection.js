// Admin Panel Protection Script
(function() {
    'use strict';
    
    // Simple password protection
    const ADMIN_PASSWORD = 'vedanshsharma'; // Change this in production
    
    // Check if user is authenticated
    function checkAuth() {
        const isAuthenticated = sessionStorage.getItem('adminAuth') === 'true';
        if (!isAuthenticated) {
            const password = prompt('Enter admin password to access this panel:');
            if (password !== ADMIN_PASSWORD) {
                alert('Access denied. Incorrect password.');
                window.location.href = '/index.html';
                return false;
            }
            sessionStorage.setItem('adminAuth', 'true');
        }
        return true;
    }
    
    // Disable common scraping methods
    const disableSelection = () => {
        document.addEventListener('selectstart', function(e) {
            e.preventDefault();
            return false;
        });
        
        document.addEventListener('dragstart', function(e) {
            e.preventDefault();
            return false;
        });
    };
    
    // Disable right-click and keyboard shortcuts
    const disableDevTools = () => {
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
        
        document.addEventListener('keydown', function(e) {
            // Disable F12, Ctrl+Shift+I, Ctrl+U, Ctrl+S
            if (e.keyCode === 123 || 
                (e.ctrlKey && e.shiftKey && e.keyCode === 73) ||
                (e.ctrlKey && e.keyCode === 85) ||
                (e.ctrlKey && e.keyCode === 83)) {
                e.preventDefault();
                return false;
            }
        });
    };
    
    // Obfuscate page content from basic scrapers (user-friendly version)
    const obfuscateContent = () => {
        const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        
        if (isLocalhost) {
            // No obfuscation for localhost - immediate visibility
            document.body.style.visibility = 'visible';
            document.body.style.opacity = '1';
            console.log('%cAdmin obfuscation: Disabled for localhost', 'color: green; font-size: 12px;');
            return;
        }
        
        // For production: minimal delay with smooth transition
        document.body.style.visibility = 'visible';
        document.body.style.opacity = '0.9';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
            document.body.style.transition = 'opacity 0.2s ease-in';
        }, Math.random() * 500 + 200); // Reduced from 500-1500ms to 200-700ms
    };
    
    // Initialize protection when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        if (!checkAuth()) {
            return;
        }
        
        disableSelection();
        disableDevTools();
        obfuscateContent();
        
        // Add warning for developer tools
        console.log('%cSTOP!', 'color: red; font-size: 50px; font-weight: bold;');
        console.log('%cThis is a browser feature intended for developers. Unauthorized access to this admin panel is prohibited.', 'color: red; font-size: 16px;');
    });
    
    // Detect if page is being scraped
    let pageLoadTime = Date.now();
    window.addEventListener('beforeunload', function() {
        let timeOnPage = Date.now() - pageLoadTime;
        if (timeOnPage < 1000) {
            // Page was accessed very briefly, might be a scraper
            console.warn('Potential scraping attempt detected');
        }
    });
    
})(); 
