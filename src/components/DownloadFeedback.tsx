'use client';

import { Button } from "@/components/ui/button";
import { jsPDF } from "jspdf";


const sanitizeText = (text: string) => {
  if (!text) return '';
  return text.replace(/[^\x00-\x7F]/g, "");
};

interface DownloadFeedbackButtonProps {
  interviewId: string;
  feedbackData: Feedback | null; 
}

const DownloadFeedbackButton: React.FC<DownloadFeedbackButtonProps> = ({ interviewId, feedbackData }) => {
  const downloadFeedbackAsPDF = () => {
    const doc = new jsPDF();
    const margin = 14;
    const lineHeight = 8;
    const pageHeight = doc.internal.pageSize.height;
    const maxLineWidth = doc.internal.pageSize.width - margin * 2;
  
    let y = 20;
  
    const checkAddPage = (lineCount = 1) => {
      if (y + lineHeight * lineCount > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
    };
  
    // Helper to write wrapped text with auto-pagination
    const writeText = (text: string) => {
      const lines = doc.splitTextToSize(text, maxLineWidth);
      checkAddPage(lines.length);
      doc.text(lines, margin, y);
      y += lines.length * lineHeight;
    };
  
    // Title
    doc.setFontSize(18);
    writeText("Interview Feedback");
  
    doc.setFontSize(12);
    writeText(`Interview Date: ${new Date(feedbackData?.createdAt as string).toLocaleDateString()}`);
  
    // Strengths
    doc.setFontSize(14);
    writeText("Your Strengths:");
    feedbackData?.strengths.forEach(str => writeText(`- ${sanitizeText(str)}`));
  
    // Areas for Improvement
    writeText(" Areas for Improvement:");
    feedbackData?.areasForImprovement.forEach(area => writeText(`- ${sanitizeText(area)}`));
  
    // Category Scores
    writeText("Category Scores:");
    feedbackData?.categoryScores.forEach(category => {
      writeText(`${sanitizeText(category.name)}: ${category.score}`);
      writeText(`Comment: ${sanitizeText(category.comment)}`);
    });
  
    // Final Assessment
    writeText("Final Assessment:");
    writeText(sanitizeText(feedbackData?.finalAssessment || ""));
  
    // Total Score
    writeText("Total Score:");
    writeText(feedbackData?.totalScore?.toString() || "N/A");
  
    // Save PDF
    doc.save(`feedback-${interviewId}.pdf`);
  };
  
  

  return (
    <Button onClick={downloadFeedbackAsPDF} className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white">
      Download Feedback (PDF)
    </Button>
  );
};

export default DownloadFeedbackButton;
