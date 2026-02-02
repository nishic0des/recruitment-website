# SCOPE Club Recruitment Portal

A modern, interactive recruitment platform for the SCOPE Club, featuring a sleek dark theme with animated particles and comprehensive admin functionality.

## 🚀 Features

### User-Facing Application

- **Modern Dark Theme UI** with gradient backgrounds and floating particle animations
- **Responsive Design** that works seamlessly across all devices
- **Interactive Elements** with smooth transitions and hover effects
- **Monospace Font** styling for a developer-centric aesthetic
- **College & SCOPE Branding** with dual logo display

### Admin Panel

- **Secure Admin Dashboard** with protection mechanisms
- **Firebase Integration** for real-time data management
- **Application Management** system for recruitment processing
- **Security Headers** and content protection features

## 🛠️ Technology Stack

- **Frontend**: Pure HTML5, CSS3, and JavaScript
- **Backend**: Firebase (Firestore, Authentication)
- **Deployment**: Vercel with custom security headers
- **Styling**: Custom CSS with animations and gradients
- **Security**: Content Security Policy, XSS protection, and access controls

## 📁 Project Structure

```
scope-recruitment/
├── index.html              # Main recruitment portal
├── admin.html              # Admin dashboard (restricted access)
├── firebase-config.js      # Firebase configuration with environment variables
├── admin-protection.js     # Security mechanisms for admin panel
├── security-headers.js     # Additional security implementations
├── vercel.json            # Deployment configuration with security headers
├── robots.txt             # Search engine directives
├── scope_logo.png          # SCOPE club logo
├── scope_logo-removebg-preview.png  # Transparent SCOPE logo
├── college-logo.png       # College institution logo
└── README.md              # This file
```

## 🔧 Setup & Installation

### Prerequisites

- Node.js (for local development)
- Firebase project setup
- Vercel account (for deployment)

### Local Development

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd scope-recruitment
   ```

2. Set up Firebase:
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore Database
   - Set up Authentication if needed
   - Copy your Firebase configuration

3. Configure environment variables:
   - Set up the following in your environment or Vercel dashboard:
     - `NEXT_PUBLIC_FIREBASE_API_KEY`
     - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
     - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
     - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
     - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
     - `NEXT_PUBLIC_FIREBASE_APP_ID`
     - `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`

4. Run locally:
   ```bash
   # Using a simple HTTP server
   npx serve .
   # Or using Python
   python -m http.server 8000
   ```

### Deployment

The project is configured for Vercel deployment with:

- Custom security headers
- Environment variable support
- Admin panel protection
- SEO optimization

## 🔒 Security Features

- **Content Security Policy** headers
- **XSS Protection** with mode block
- **Clickjacking Prevention** via X-Frame-Options
- **Admin Panel Protection** with access controls
- **Environment Variable** configuration for sensitive data
- **Robots.txt** configuration for search engine control

## 🎨 Design Features

- **Gradient Backgrounds** with modern color schemes
- **Floating Particle Animations** for visual appeal
- **Responsive Grid Layouts**
- **Hover Effects** and micro-interactions
- **Monospace Typography** for developer aesthetic
- **Dark Theme** optimized for reduced eye strain

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of the SCOPE Club recruitment initiative. Please contact the club administrators for usage permissions.

## 📞 Contact

For questions, support, or administrative access:

- SCOPE Club Administration
- College IT Department

---

**Note**: The admin panel (`/admin.html`) is restricted and requires proper authentication credentials for access.
