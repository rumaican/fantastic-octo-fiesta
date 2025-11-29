import React, { useState } from 'react';
import { Button } from '../../../shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/components/ui/card';
import { Download, FileText, Mail, Loader2 } from 'lucide-react';
import { generatePDF } from '../../../lib/pdf/generator';
import { useToast } from '../../../shared/hooks/useToast';

interface ExportOptionsProps {
  contentRef: React.RefObject<HTMLDivElement>;
  contractName?: string;
}

export const ExportOptions: React.FC<ExportOptionsProps> = ({ contentRef, contractName = 'umowa' }) => {
  const [isExporting, setIsExporting] = useState(false);
  const { toast } = useToast();

  const handlePDFExport = async () => {
    if (!contentRef.current) {
      toast.toast.error('Brak zawartości do eksportu');
      return;
    }

    setIsExporting(true);
    try {
      await generatePDF(contentRef.current, {
        filename: `${contractName}.pdf`,
      });
      toast.toast.success('PDF wygenerowany pomyślnie!');
    } catch (error) {
      console.error('PDF export failed:', error);
      toast.toast.error('Błąd podczas generowania PDF');
    } finally {
      setIsExporting(false);
    }
  };

  const handleEmailExport = () => {
    // TODO: Implement email sending via Supabase Edge Functions or email service
    toast.toast.loading('Funkcja wysyłania emaili wkrótce dostępna');
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Eksport</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button
          onClick={handlePDFExport}
          disabled={isExporting}
          className="w-full"
          variant="outline"
        >
          {isExporting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generowanie...
            </>
          ) : (
            <>
              <Download className="mr-2 h-4 w-4" />
              Pobierz PDF
            </>
          )}
        </Button>
        <Button
          onClick={handleEmailExport}
          className="w-full"
          variant="outline"
          disabled
        >
          <Mail className="mr-2 h-4 w-4" />
          Wyślij emailem (wkrótce)
        </Button>
      </CardContent>
    </Card>
  );
};


