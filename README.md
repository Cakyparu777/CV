# Cody Scherrer - Professional CV

A modern, responsive React application that displays Cody Scherrer's professional CV with PDF download functionality.

## Features

- **Professional Design**: Clean, two-column layout matching the original CV design
- **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **PDF Export**: One-click PDF download functionality
- **Modern Tech Stack**: Built with React, HTML2Canvas, and jsPDF

## Tech Stack

- React 18
- HTML2Canvas (for capturing the CV as an image)
- jsPDF (for generating PDF files)
- CSS3 with Flexbox
- Inter font family for professional typography

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open your browser and navigate to `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

This will create an optimized build in the `build` folder.

## Usage

1. **View the CV**: The application displays Cody Scherrer's professional CV in a clean, two-column layout
2. **Download PDF**: Click the "Download PDF" button to generate and download a PDF version of the CV
3. **Responsive Design**: The CV automatically adapts to different screen sizes

## CV Sections

### Left Column (Teal Background)
- Personal Information (Name, Title, Contact Details)
- Education (Texas A&M University)
- Skills (Technical and Soft Skills)
- Certifications (MCSE, CCNA)

### Right Column (White Background)
- Work Experience with detailed achievements:
  - IT Engineer at Loomis Armored US, LLC (2020-current)
  - Network Engineer at ADP (2017-2020)
  - Systems Support Engineer at Two Sigma (2012-2017)
  - IT Support Engineer at Capital One (2009-2012)

## Customization

The CV is built with modular components, making it easy to customize:

- `src/components/PersonalInfo.js` - Left column content
- `src/components/WorkExperience.js` - Right column content
- `src/App.css` - Main layout and styling
- Component-specific CSS files for detailed styling

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is for demonstration purposes. Please ensure you have the right to use any personal information displayed in the CV.
