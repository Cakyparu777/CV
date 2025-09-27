import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './App.css';
import PersonalInfo from './components/PersonalInfo';
import WorkExperience from './components/WorkExperience';
import CoverLetter from './components/CoverLetter';

function App() {
  const cvRef = useRef(null);

  const downloadPDF = async () => {
    if (!cvRef.current) return;

    try {
      const canvas = await html2canvas(cvRef.current, {
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        removeContainer: true
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.85);
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('Cody_CV.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="App">
      <div className="cv-container">
        <div className="download-button-container">
          <button onClick={downloadPDF} className="download-btn">
            Download PDF
          </button>
        </div>
        
        <div className="cv" ref={cvRef}>
          <div className="cv-left">
            <PersonalInfo />
          </div>
          <div className="cv-right">
            {/* <CoverLetter /> */}
            <WorkExperience />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
