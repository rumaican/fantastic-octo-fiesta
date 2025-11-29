import React, { useState } from 'react';
import { Button } from '../../../shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/components/ui/card';
import { Textarea } from '../../../shared/components/ui/textarea';
import { Sparkles, Loader2, CheckCircle } from 'lucide-react';
import { useAISuggestions } from '../hooks/useAISuggestions';
import { motion, AnimatePresence } from 'framer-motion';

interface AIAssistantProps {
  contractText: string;
  onReviewComplete?: (review: string) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ contractText, onReviewComplete }) => {
  const [review, setReview] = useState<string>('');
  const [showReview, setShowReview] = useState(false);
  const { reviewContract, isLoading } = useAISuggestions();

  const handleReview = async () => {
    const result = await reviewContract(contractText);
    setReview(result);
    setShowReview(true);
    onReviewComplete?.(result);
  };

  return (
    <Card className="border-blue-200 bg-blue-50/50">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-blue-600" />
          <CardTitle className="text-lg text-blue-900">Asystent AI</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={handleReview}
          disabled={isLoading || !contractText}
          className="w-full"
          variant="outline"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analizowanie...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Przeanalizuj umowę
            </>
          )}
        </Button>

        <AnimatePresence>
          {showReview && review && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 p-4 bg-white rounded-lg border border-blue-200"
            >
              <div className="flex items-start gap-2 mb-2">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <h4 className="font-semibold text-gray-900">Sugestie AI:</h4>
              </div>
              <div className="text-sm text-gray-700 whitespace-pre-wrap">{review}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
};


