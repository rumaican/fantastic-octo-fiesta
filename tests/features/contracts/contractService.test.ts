import { describe, it, expect, vi, beforeEach } from 'vitest';
import { contractService } from '../../../src/features/contracts/services/contractService';
import { supabase } from '../../../src/lib/supabase/client';

// Mock Supabase
vi.mock('../../../src/lib/supabase/client', () => ({
  supabase: {
    auth: {
      getUser: vi.fn(),
    },
    from: vi.fn(),
  },
}));

describe('contractService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getAll', () => {
    it('should fetch all contracts', async () => {
      const mockContracts = [
        {
          id: '1',
          template_id: 'rental',
          name: 'Test Contract',
          form_data: { field1: 'value1' },
          updated_at: '2024-01-01T00:00:00Z',
        },
      ];

      const mockSelect = vi.fn().mockReturnThis();
      const mockOrder = vi.fn().mockResolvedValue({ data: mockContracts, error: null });

      vi.mocked(supabase.from).mockReturnValue({
        select: mockSelect,
      } as any);
      mockSelect.mockReturnValue({
        order: mockOrder,
      });

      const result = await contractService.getAll();

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('1');
    });

    it('should handle errors', async () => {
      const mockSelect = vi.fn().mockReturnThis();
      const mockOrder = vi.fn().mockResolvedValue({
        data: null,
        error: { message: 'Database error' },
      });

      vi.mocked(supabase.from).mockReturnValue({
        select: mockSelect,
      } as any);
      mockSelect.mockReturnValue({
        order: mockOrder,
      });

      await expect(contractService.getAll()).rejects.toThrow('Failed to fetch contracts');
    });
  });
});


