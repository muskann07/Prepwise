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

    // Add interview date
    doc.setFontSize(18);
    doc.text("Interview Feedback", 14, 20);
    doc.setFontSize(12);
    doc.text(`Interview Date: ${new Date(feedbackData?.createdAt).toLocaleDateString()}`, 14, 30);

    // Add strengths
    doc.setFontSize(14);
    doc.text("✅ Your Strengths:", 14, 40);
    feedbackData?.strengths.forEach((str, index) => {
      const sanitizedStrength = sanitizeText(str);
      doc.text(`- ${sanitizedStrength}`, 14, 50 + index * 10);
    });

    // Add areas for improvement
    doc.setFontSize(14);
    doc.text("⚠️ Areas for Improvement:", 14, 60 + feedbackData?.strengths.length * 10);
    feedbackData?.areasForImprovement.forEach((area, index) => {
      const sanitizedArea = sanitizeText(area);
      doc.text(`- ${sanitizedArea}`, 14, 70 + (feedbackData?.strengths.length + index) * 10);
    });

    // Add category scores
    let yPosition = 80 + (feedbackData?.strengths.length + feedbackData?.areasForImprovement.length) * 10;
    doc.setFontSize(14);
    doc.text("📊 Category Scores:", 14, yPosition);
    feedbackData?.categoryScores.forEach((category, index) => {
      const sanitizedCategoryName = sanitizeText(category.name);
      const sanitizedCategoryComment = sanitizeText(category.comment);
      doc.text(`${sanitizedCategoryName}: ${category.score}`, 14, yPosition + 10 + index * 10);
      doc.text(`Comment: ${sanitizedCategoryComment}`, 14, yPosition + 15 + index * 10);
      yPosition += 20;
    });

    // Add final assessment
    doc.setFontSize(14);
    doc.text("📝 Final Assessment:", 14, yPosition + 10);
    const sanitizedFinalAssessment = sanitizeText(feedbackData?.finalAssessment || "");
    doc.text(sanitizedFinalAssessment, 14, yPosition + 20);

    // Add total score
    doc.setFontSize(14);
    doc.text("🏁 Total Score:", 14, yPosition + 40);
    doc.text(feedbackData?.totalScore.toString(), 14, yPosition + 50);

    // Save PDF
    doc.save(`feedback-${interviewId}.pdf`);
  };

  return (
    <Button onClick={downloadFeedbackAsPDF} className="bg-blue-600 hover:bg-blue-700 text-white">
      Download Feedback (PDF)
    </Button>
  );
};

export default DownloadFeedbackButton;
