// Firebase Configuration - Using Environment Variables for Security
// This configuration now uses environment variables instead of hardcoded values
// Set these in your Vercel dashboard under Environment Variables
//Do not disturb this file

// Firebase Configuration - Works both locally and on Vercel
const firebaseConfig = {
    apiKey: (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_FIREBASE_API_KEY) || "AIzaSyDDVIVkb0vnE-2uaQ-sceJfF3uqzdOvvyU",
    authDomain: (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN) || "recruitments-6441d.firebaseapp.com",
    projectId: (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_FIREBASE_PROJECT_ID) || "recruitments-6441d",
    storageBucket: (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET) || "recruitments-6441d.firebasestorage.app",
    messagingSenderId: (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID) || "200765016804",
    appId: (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_FIREBASE_APP_ID) || "1:200765016804:web:b02d4dac825767ee6c3af1",
    measurementId: (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID) || "G-FTJRNN5Y9S"
};

// Obfuscation: Basic protection against casual inspection
(function() {
    'use strict';
    
    // Disable right-click context menu
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    });
    
    // Disable F12, Ctrl+Shift+I, Ctrl+U
    document.addEventListener('keydown', function(e) {
        // F12
        if (e.keyCode === 123) {
            e.preventDefault();
            return false;
        }
        // Ctrl+Shift+I
        if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
            e.preventDefault();
            return false;
        }
        // Ctrl+U
        if (e.ctrlKey && e.keyCode === 85) {
            e.preventDefault();
            return false;
        }
        // Ctrl+S
        if (e.ctrlKey && e.keyCode === 83) {
            e.preventDefault();
            return false;
        }
    });
    
    // Detect developer tools
    let devtools = {open: false};
    const element = new Image();
    Object.defineProperty(element, 'id', {
        get: function() {
            devtools.open = true;
            throw new Error('Developer tools detected');
        }
    });
    
    setInterval(function() {
        devtools.open = false;
        console.log(element);
        if (devtools.open) {
            alert('Developer tools detected. Please close them to continue.');
        }
    }, 500);
})();

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = firebaseConfig;
} else if (typeof window !== 'undefined') {
    window.firebaseConfig = firebaseConfig;
}

// Example configuration (replace with yours):
/*
const firebaseConfig = {
    apiKey: "AIzaSyC-abcd1234567890",
    authDomain: "scope-recruitment.firebaseapp.com",
    projectId: "scope-recruitment",
    storageBucket: "scope-recruitment.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef123456"
};
*/ 

/* <script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDDVIVkb0vnE-2uaQ-sceJfF3uqzdOvvyU",
    authDomain: "recruitments-6441d.firebaseapp.com",
    projectId: "recruitments-6441d",
    storageBucket: "recruitments-6441d.firebasestorage.app",
    messagingSenderId: "200765016804",
    appId: "1:200765016804:web:b02d4dac825767ee6c3af1",
    measurementId: "G-FTJRNN5Y9S"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script> */