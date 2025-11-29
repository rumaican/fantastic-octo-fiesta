import React, { useRef, useState } from 'react';
import { Button } from '../../../shared/components/ui/button';
import { Skeleton } from '../../../shared/components/ui/skeleton';
import { Printer, Download, Loader2, FileCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../../../shared/hooks/useToast';

interface ContractPreviewProps {
  content: string;
  isPlaceholder: boolean;
}

// Internal Skeleton Component for Document structure
const SkeletonDocument = () => (
  <div className="w-full space-y-6 animate-in fade-in duration-700">
    <div className="flex flex-col items-center space-y-2 mb-10">
      <Skeleton className="h-8 w-3/4 max-w-[300px]" />
      <Skeleton className="h-4 w-1/3" />
    </div>

    <div className="space-y-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>

    <div className="space-y-4 pt-4">
      <Skeleton className="h-6 w-1/4" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>

    <div className="space-y-4 pt-4">
      <Skeleton className="h-6 w-1/3" />
      <div className="grid grid-cols-2 gap-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>

    <div className="flex justify-between mt-20 pt-10">
      <div className="space-y-2 w-1/3">
        <div className="border-b border-gray-300 h-8"></div>
        <Skeleton className="h-3 w-2/3 mx-auto" />
      </div>
      <div className="space-y-2 w-1/3">
        <div className="border-b border-gray-300 h-8"></div>
        <Skeleton className="h-3 w-2/3 mx-auto" />
      </div>
    </div>
  </div>
);

const ContractPreview: React.FC<ContractPreviewProps> = ({ content, isPlaceholder }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const handlePrint = () => {
    const printContent = contentRef.current;
    if (printContent) {
      const originalContents = document.body.innerHTML;
      const printArea = printContent.innerHTML;
      
      document.body.innerHTML = `
        <div style="font-family: 'Source Serif 4', serif; padding: 40px; line-height: 1.6;">
            ${printArea}
        </div>
      `;
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload(); 
    }
  };

  const handleDownloadPdf = async () => {
    if (!contentRef.current || typeof window === 'undefined') return;
    
    // @ts-ignore
    if (!window.html2pdf) {
      toast.toast.error("Biblioteka html2pdf nie została załadowana.");
      return;
    }

    setIsDownloading(true);
    const element = contentRef.current;
    const opt = {
      margin:       20,
      filename:     'umowa.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // @ts-ignore
      await window.html2pdf().set(opt).from(element).save();
      toast.toast.success("PDF pobrany pomyślnie!");
    } catch (e) {
      console.error("PDF generation failed", e);
      toast.toast.error("Błąd podczas generowania PDF.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-[#F9FAFB]/95 backdrop-blur-sm py-2 flex items-center justify-between border-b border-gray-200/50 pb-4">
        <div className="flex items-center gap-2 text-gray-700">
           <FileCheck className={isPlaceholder ? "text-gray-400" : "text-green-600"} size={20} />
           <h2 className="text-lg font-semibold tracking-tight">Podgląd umowy</h2>
        </div>
        
        <div className="flex gap-2">
           <Button variant="ghost" size="sm" onClick={handlePrint} disabled={isPlaceholder} className="text-gray-500 hover:text-gray-900">
              <Printer className="h-4 w-4" />
           </Button>
           <Button 
             variant="default" 
             size="sm" 
             onClick={handleDownloadPdf} 
             disabled={isPlaceholder || isDownloading}
             className="gap-2 shadow-sm"
           >
              {isDownloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              Pobierz PDF
           </Button>
        </div>
      </div>

      {/* Paper View */}
      <div className="flex-1 relative overflow-hidden flex flex-col items-center">
        <div className="w-full max-w-[210mm] min-h-[297mm] mx-auto bg-white shadow-md border border-gray-200 rounded-sm p-8 md:p-12 lg:p-16 transition-all duration-300 ease-in-out">
            <AnimatePresence mode="wait">
              {isPlaceholder ? (
                <motion.div
                  key="skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <SkeletonDocument />
                </motion.div>
              ) : (
                <motion.div 
                  key={content}
                  initial={{ opacity: 0.8, filter: "blur(2px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0.8 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  ref={contentRef}
                  className="prose prose-stone max-w-none whitespace-pre-wrap font-serif leading-relaxed text-gray-900 text-sm md:text-base selection:bg-blue-100 selection:text-blue-900"
                  style={{ fontFamily: '"Source Serif 4", serif' }}
                >
                  {content}
                </motion.div>
              )}
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ContractPreview;


