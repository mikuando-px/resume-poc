import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ResumeData } from './types';
import { convertToJapaneseEra } from './masterData';

// PDFを生成してダウンロード
export const generateAndDownloadPDF = async (elementId: string, fileName: string = '履歴書.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('PDF生成対象の要素が見つかりません');
  }
  
  try {
    // HTML要素をCanvasに変換
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });
    
    // CanvasからPDFを生成
    const imgData = canvas.toDataURL('image/png');
    
    // JIS B5サイズ（182mm × 257mm）
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'b5',
    });
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = 0;
    
    // 1ページ目
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;
    
    // 複数ページに分割（必要な場合）
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }
    
    // PDFをダウンロード
    pdf.save(fileName);
  } catch (error) {
    console.error('PDF生成エラー:', error);
    throw new Error('PDFの生成に失敗しました');
  }
};

// PDFプレビュー用のBlobを生成
export const generatePDFBlob = async (elementId: string): Promise<Blob> => {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('PDF生成対象の要素が見つかりません');
  }
  
  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });
    
    const imgData = canvas.toDataURL('image/png');
    
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'b5',
    });
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    
    return pdf.output('blob');
  } catch (error) {
    console.error('PDF生成エラー:', error);
    throw new Error('PDFの生成に失敗しました');
  }
};

