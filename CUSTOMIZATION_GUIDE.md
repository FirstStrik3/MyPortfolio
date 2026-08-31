# 🚀 Complete Customization & Vercel Deployment Guide

This guide details exactly **where and how** to customize your new portfolio website, upload your resume, update personal projects, configure the contact form, and host it live on Vercel for free.

---

## 📁 Project Directory Structure

```text
Portfolio_Website/
├── index.html                  # 📄 Main HTML structure (all sections & texts)
├── CUSTOMIZATION_GUIDE.md      # 📘 You are here!
├── README.md                   # 📄 Quick project overview
├── vercel.json                 # ⚡ Vercel optimization config
├── package.json                # 📦 Dev scripts
│
├── assets/
│   ├── docs/
│   │   └── resume.pdf          # 📄 YOUR RESUME PDF (Replace this file!)
│   └── images/
│       ├── profile.jpg         # 👤 Your Hero profile photo
│       ├── project-1.jpg       # 🖼️ Project 1 mockup thumbnail
│       ├── project-2.jpg       # 🖼️ Project 2 mockup thumbnail
│       ├── project-3.jpg       # 🖼️ Project 3 mockup thumbnail
│       ├── project-4.jpg       # 🖼️ Project 4 mockup thumbnail
│       ├── project-5.jpg       # 🖼️ Project 5 mockup thumbnail
│       └── project-6.jpg       # 🖼️ Project 6 mockup thumbnail
│
├── css/
│   ├── style.css               # 🎨 Main styling, responsive layout, animations
│   └── skins/
│       ├── color-1.css         # 🔵 Electric Blue
│       ├── color-2.css         # 🔴 Crimson Rose
│       ├── color-3.css         # 🟢 Emerald Green
│       ├── color-4.css         # 🟡 Golden Amber
│       ├── color-5.css         # 🟣 Cyber Violet
│       └── color-6.css         # 🌊 Aqua Teal
│
└── js/
    ├── main.js                 # ⚡ Navigation, typing animation, contact form & modal
    ├── style-switcher.js       # 🎨 Theme customizer & dark/light mode toggle
    └── projects-data.js        # 📊 Structured JS dataset for projects & profile
```

---

## 🎯 Step-by-Step Customization Map

### 1. 📄 Uploading & Updating Your Resume
To make your resume downloadable:
1. Save your resume in PDF format as `resume.pdf`.
2. Move your file into `assets/docs/resume.pdf` (replacing the placeholder).
3. In `index.html`, locate:
   - **Hero Section (Line ~95)**: `<a href="assets/docs/resume.pdf" download="YourName_Resume.pdf" ...>`
   - **About Section (Line ~328)**: `<a href="assets/docs/resume.pdf" download="YourName_Resume.pdf" ...>`
   - **Contact Section (Line ~535)**: `<a href="assets/docs/resume.pdf" download="YourName_Resume.pdf" ...>`
4. Change `download="Alex_Morgan_Resume.pdf"` to your preferred downloaded file name (e.g. `John_Doe_Resume.pdf`).

---

### 2. 👤 Personal Details & Profile Photo
- **Profile Photo**:
  - Replace `assets/images/profile.jpg` with your own portrait photo (recommended ratio: 1:1 or 4:5, approx 800x800px).
- **Name & Brand Logo**:
  - In `index.html` (Lines ~38-42), update `Alex<span>.dev</span>` to your brand name.
- **Hero Title & Bio**:
  - In `index.html` (Lines ~78-90), update `Hello, my name is <span class="name">Alex Morgan</span>` and the `<p class="bio-text">` paragraph.
- **Animated Typing Words**:
  - Open `js/main.js` (Lines ~10-18) and modify the `wordsToType` array:
    ```javascript
    const wordsToType = [
      'Software Engineer',
      'Full Stack Developer',
      'Python Specialist',
      'UI/UX Designer'
    ];
    ```

---

### 3. 🌐 Social Links
In `index.html` (Lines ~55-68), update the social media URLs:
- GitHub: `href="https://github.com/yourusername"`
- LinkedIn: `href="https://linkedin.com/in/yourusername"`
- Twitter / X: `href="https://x.com/yourusername"`
- Direct Email: `href="mailto:youremail@example.com"`

---

### 4. 🛠️ Skills & Experience Timeline
- **About Me Details**:
  - In `index.html` (Lines ~155-185), customize your Experience, Degree, Location, Phone, and Email.
- **Skill Bars**:
  - In `index.html` (Lines ~215-275), edit skill titles and progress percentage (e.g. `<div class="progress" style="width: 90%;"></div>`).
- **Work Experience & Education**:
  - In `index.html` (Lines ~280-360), update company names, dates, job titles, university, degrees, and descriptions.

---

### 5. 💼 Projects & Portfolio
Each project card is located in `index.html` under `#projects` (Lines ~390-500):
- **Category Filter**: `data-category="web"`, `data-category="fullstack"`, or `data-category="mobile"`.
- **Project Thumbnail**: Replace or update `assets/images/project-X.jpg`.
- **Title & Description**: Edit the `<h4>` and `<p>` tags.
- **Tech Stack Badges**: Add or remove `<span>Tech</span>` inside `.tech-tags`.
- **Links**: Update `<a href="..." class="github-link">` and `<a href="..." class="demo-link">`.

---

### 6. 📬 Contact Form Configuration
You have two great options for receiving messages from visitors:

#### Option A: Free Formspree Integration (Recommended)
1. Go to [https://formspree.io](https://formspree.io) and create a free account.
2. Create a new form and copy your unique Form ID (e.g. `https://formspree.io/f/mqkzerab`).
3. In `index.html` (Line ~555), replace `<form id="contactForm">` with:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

#### Option B: EmailJS / Direct Mailto
- You can also link directly via `mailto:youremail@example.com` or keep the built-in JavaScript validation and toast alert.

---

### 7. 🎨 Default Color Theme & Dark/Light Mode
- **Default Accent Color**:
  - In `index.html` (Line ~30), change `href="css/skins/color-1.css"` to `color-2.css`, `color-3.css`, etc.
- **Default Dark / Light Mode**:
  - To make Light Mode the default on first load, remove `class="dark"` from `<body class="dark">` in `index.html`.

---

## ⚡ How to Deploy on Vercel (Free & Instant)

### Method 1: Deploy via GitHub (Recommended)
1. Initialize a Git repository and push this folder to your GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_PORTFOLIO_REPO.git
   git push -u origin main
   ```
2. Go to [https://vercel.com](https://vercel.com) and log in with GitHub.
3. Click **"Add New..."** &rarr; **"Project"**.
4. Select your portfolio repository and click **"Deploy"**.
5. Vercel will instantly detect `index.html` and `vercel.json` and deploy it globally with free SSL and custom domains!

### Method 2: Deploy via Vercel CLI
1. Open PowerShell / Terminal in this folder.
2. Run:
   ```bash
   npx vercel
   ```
3. Follow the prompts (Select default settings). Your website is live in 30 seconds!

### Method 3: Drag & Drop Deploy
1. Go to [vercel.com/new](https://vercel.com/new).
2. Drag and drop this `Portfolio_Website` directory into the browser upload box.
3. Click **Deploy**. Done!
