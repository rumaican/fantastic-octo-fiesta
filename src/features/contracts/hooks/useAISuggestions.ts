import { useState } from 'react';
import { geminiClient } from '../../../lib/gemini/client';
import { ContractValues } from '../../../shared/types';
import { useToast } from '../../../shared/hooks/useToast';

export const useAISuggestions = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const suggestFields = async (
    contractType: string,
    partialData: ContractValues
  ): Promise<ContractValues> => {
    setIsLoading(true);
    try {
      const suggestions = await geminiClient.suggestFields(contractType, partialData);
      toast.toast.success('Sugestie wygenerowane!');
      return suggestions as ContractValues;
    } catch (error) {
      console.error('Failed to get suggestions:', error);
      toast.toast.error('Nie udało się wygenerować sugestii.');
      return {};
    } finally {
      setIsLoading(false);
    }
  };

  const reviewContract = async (contractText: string): Promise<string> => {
    setIsLoading(true);
    try {
      const review = await geminiClient.reviewContract(contractText);
      toast.toast.success('Analiza zakończona!');
      return review;
    } catch (error) {
      console.error('Failed to review contract:', error);
      toast.toast.error('Nie udało się przeanalizować umowy.');
      return '';
    } finally {
      setIsLoading(false);
    }
  };

  const generateFromDescription = async (
    description: string,
    contractType: string
  ): Promise<ContractValues> => {
    setIsLoading(true);
    try {
      const fields = await geminiClient.generateFromDescription(description, contractType);
      toast.toast.success('Pola wygenerowane z opisu!');
      return fields as ContractValues;
    } catch (error) {
      console.error('Failed to generate from description:', error);
      toast.toast.error('Nie udało się wygenerować pól z opisu.');
      return {};
    } finally {
      setIsLoading(false);
    }
  };

  return {
    suggestFields,
    reviewContract,
    generateFromDescription,
    isLoading,
  };
};


