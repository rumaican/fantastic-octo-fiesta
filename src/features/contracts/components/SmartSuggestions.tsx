import React from 'react';
import { Button } from '../../../shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/components/ui/card';
import { Sparkles } from 'lucide-react';
import { useAISuggestions } from '../hooks/useAISuggestions';
import { ContractValues } from '../../../shared/types';

interface SmartSuggestionsProps {
  contractType: string;
  currentValues: ContractValues;
  onApply: (values: ContractValues) => void;
}

export const SmartSuggestions: React.FC<SmartSuggestionsProps> = ({
  contractType,
  currentValues,
  onApply,
}) => {
  const { suggestFields, isLoading } = useAISuggestions();

  const handleSuggest = async () => {
    const suggestions = await suggestFields(contractType, currentValues);
    if (Object.keys(suggestions).length > 0) {
      onApply(suggestions);
    }
  };

  return (
    <Card className="border-purple-200 bg-purple-50/50">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-600" />
          <CardTitle className="text-lg text-purple-900">Inteligentne sugestie</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <Button
          onClick={handleSuggest}
          disabled={isLoading}
          className="w-full"
          variant="outline"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          {isLoading ? 'Generowanie...' : 'Zasugeruj wartości pól'}
        </Button>
      </CardContent>
    </Card>
  );
};


