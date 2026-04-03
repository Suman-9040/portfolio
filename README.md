# Modern Full Stack Developer Portfolio

A beautiful, responsive portfolio website built with React, Vite, Framer Motion, and React Icons.

## 🚀 Features

- **Modern UI/UX** - Gradient backgrounds, smooth animations, glassmorphism effects
- **Fully Responsive** - Works perfectly on all devices (desktop, tablet, mobile)
- **Single Page Application** - Fast navigation with React Router
- **Animated Components** - Smooth entrance animations using Framer Motion
- **Professional Sections**:
  - Home/Hero section
  - About Me
  - Skills & Technologies
  - Featured Projects
  - Contact Form
- **Easy to Customize** - Well-organized code structure
- **Production Ready** - Optimized for deployment

## 📦 Tech Stack

- **Frontend**: React 18, Vite
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Styling**: CSS3 with modern features

## 🛠️ Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:5173
```

## 🎨 Customization Guide

### 1. Update Personal Information

**File**: `src/pages/Home.jsx`
- Replace `[Your Name]` with your actual name
- Update social media links (GitHub, LinkedIn, Email)

```jsx
// Example:
<h1>Hi, I'm John Doe</h1>
<a href="https://github.com/johndoe" ...>
<a href="https://linkedin.com/in/johndoe" ...>
<a href="mailto:john.doe@example.com">
```

### 2. Update About Section

**File**: `src/pages/About.jsx`
- Modify the about text to reflect your journey
- Add your photo (place image in `public/` folder and reference it)

```jsx
// Replace the emoji div with your image:
<img src="/your-photo.jpg" alt="Your Name" className="profile-img" />
```

### 3. Customize Skills

**File**: `src/pages/Skills.jsx`
- Edit the `skillCategories` array
- Add/remove skills based on your expertise
- Change icons from React Icons library

```jsx
const skillCategories = [
  {
    title: 'Your Category',
    icon: <YourIcon />,
    skills: ['Skill 1', 'Skill 2', 'Skill 3']
  }
];
```

### 4. Update Projects

**File**: `src/pages/Projects.jsx`
- Replace sample projects with your actual projects
- Update descriptions, tags, and links
- Add more projects as needed

```jsx
const projects = [
  {
    title: 'Your Project',
    description: 'Detailed description',
    tags: ['React', 'Node.js'],
    github: 'https://github.com/yourusername/project',
    live: 'https://your-project.com'
  }
];
```

### 5. Contact Form Integration

**File**: `src/pages/Contact.jsx`
- Integrate with email services (EmailJS, Formspree, etc.)
- Or connect to your backend API

```jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  // Add your submission logic here
  await fetch('YOUR_API_ENDPOINT', {
    method: 'POST',
    body: JSON.stringify(formData)
  });
};
```

### 6. Color Scheme

**File**: `src/index.css`
- Update the gradient background colors

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 📱 Pages Structure

```
src/
├── components/
│   └── Navbar.jsx          # Navigation component
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── About.jsx           # About section
│   ├── Skills.jsx          # Skills showcase
│   ├── Projects.jsx        # Projects gallery
│   └── Contact.jsx         # Contact form
├── App.jsx                 # Main app component
├── App.css                 # Global styles
└── index.css               # Base styles
```

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com)

3. Import your repository

4. Deploy! (Settings are auto-detected)

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify](https://netlify.com)

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Deploy:
```bash
npm run deploy
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🌟 Features to Add (Optional)

- Dark/Light theme toggle
- Blog section
- Testimonials
- Resume/CV download
- Analytics integration
- SEO optimization
- Progressive Web App (PWA) features

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips

1. Keep your portfolio updated with recent projects
2. Use high-quality images
3. Write clear, concise project descriptions
4. Include links to live demos when possible
5. Test on multiple devices before deploying
6. Optimize images for faster loading
7. Add meta tags for better SEO

## 🤝 Support

For questions or issues, please create an issue in the repository.

---

**Built with ❤️ using React and Vite**
