# Professional Resume Builder — Career Preparation Module

This is the **Member-5 (`Member-5` branch)** module for the **Skill Development Portal** project: a clean, responsive **Professional Resume Builder** built strictly using **HTML, CSS, and JavaScript**.

## Module Details

- **Project:** Skill Development Portal
- **Branch:** `Member-5`
- **Module:** Career Preparation Module (Resume Builder)
- **Contributor:** Asvika R

## Features

- Enter personal details, job title, contact information, and location
- Upload and preview a profile photo (validated to accept image files only)
- Add career objective/profile, education, internship/work experience, certifications & achievements, and languages
- Add technical skills (one skill per line) rendered as a bulleted list
- Add multiple projects (separated by blank lines) rendered as distinct blocks
- Optional references section (automatically hidden when empty)
- **Update Resume** button to refresh the live resume preview
- **Clear All Details** button to reset the form and preview
- **Print / Save PDF** button formatted for A4 print output (`@media print`)
- Mobile-responsive two-column layout (`@media (max-width: 650px)`)

## Tech Stack

- **HTML** (`index.html`) — Structure and form fields
- **CSS** (`style.css`) — Styling, responsive layout, and A4 print formatting
- **JavaScript** (`script.js`) — Dynamic preview updates, photo upload handling, reset, and print functionality

No frameworks, libraries, or other programming languages are used.

## File Structure

```text
Skill-Development-Portal/
├── index.html   # HTML markup for the form and resume preview
├── style.css    # Styling, responsive rules, and print/PDF layout
├── script.js    # Resume preview, photo upload, clear, and print logic
└── README.md    # Module documentation
```

## How to Use

1. Open `index.html` in any modern web browser.
2. Fill in your details in the **Enter Your Details** form.
   - Enter one technical skill per line.
   - Separate multiple projects with a blank line.
   - Upload a profile image if desired.
3. Click **Update Resume** to display your formatted resume in the preview area.
4. Click **Print / Save PDF** to print your resume or save it as an A4 PDF.
5. Click **Clear All Details** to reset all fields and start fresh.
