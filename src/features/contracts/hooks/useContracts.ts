import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { contractService, CreateContractInput, UpdateContractInput } from '../services/contractService';
import { SavedContract } from '../../../shared/types';
import { useToast } from '../../../shared/hooks/useToast';

export const useContracts = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const {
    data: contracts = [],
    isLoading,
    error,
  } = useQuery<SavedContract[]>({
    queryKey: ['contracts'],
    queryFn: () => contractService.getAll(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const createMutation = useMutation({
    mutationFn: (input: CreateContractInput) => contractService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contracts'] });
      toast.toast.success('Umowa utworzona!');
    },
    onError: (error: Error) => {
      toast.toast.error(`Błąd: ${error.message}`);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateContractInput }) =>
      contractService.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contracts'] });
      toast.toast.success('Umowa zaktualizowana!');
    },
    onError: (error: Error) => {
      toast.toast.error(`Błąd: ${error.message}`);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => contractService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contracts'] });
      toast.toast.success('Umowa usunięta!');
    },
    onError: (error: Error) => {
      toast.toast.error(`Błąd: ${error.message}`);
    },
  });

  return {
    contracts,
    isLoading,
    error,
    createContract: createMutation.mutate,
    updateContract: updateMutation.mutate,
    deleteContract: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};


