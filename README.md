# VitalCore Physiotherapy & Rehab

A responsive, patient-focused web application for a physiotherapy and rehabilitation center built with **React (Vite)**, **React Router**, and **Bootstrap 5**. It showcases clinic treatments, specialists, facilities, and provides an interactive appointment enquiry form.

## Live Demo & Repository

- **Live Website:** `[Paste your Vercel URL here after deployment]`
- **GitHub Repository:** `https://github.com/Sumanth-yadav18/vitalcore-physio`

## Pages & Features

### 1. Home (`/`)
- Hero section with clear headline, clinic tagline, key stats, and CTA buttons
- Brief introduction to the clinic and core care highlights
- Overview of physiotherapy services and specializations
- 4-step treatment and recovery approach
- Meet Our Experts section with physiotherapist profiles
- Facilities and infrastructure highlights
- Patient testimonials and ratings
- Appointment booking CTA and responsive footer

### 2. About Us (`/about`)
- Detailed overview, Mission, and Vision
- Experience, expertise, and Why Choose Us highlights
- Expanded service descriptions and treatment methodology
- Physiotherapist profiles with qualifications and specialties
- Facilities overview and consultation CTA

### 3. Contact Us (`/contact`)
- Contact & appointment enquiry form (Full Name, Email, Phone Number, Enquiry Type, Message)
- Client-side form validation with inline error messages and submission confirmation
- Clinic address, phone number, email, clinic hours, and social links

## Tech Stack

- **React (Vite)** — component-based UI and fast development/build setup
- **React Router DOM** — client-side routing between Home, About Us, and Contact Us
- **Bootstrap 5** — responsive grid system, mobile navbar collapse, and form controls
- **Custom CSS** — fluid typography (`clamp`), hover effects, and scaling up to 4K monitors
- **Lucide React** — clean, lightweight UI icons

## Folder Structure

```text
physio-care/
├── index.html
├── vercel.json
├── public/
└── src/
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ServiceCard.jsx
    │   └── TeamCard.jsx
    ├── data/
    │   └── content.js
    ├── pages/
    │   ├── Home.jsx
    │   ├── About.jsx
    │   └── Contact.jsx
    ├── App.jsx
    ├── index.css
    └── main.jsx