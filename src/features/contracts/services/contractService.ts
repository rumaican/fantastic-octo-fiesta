import { supabase } from '../../../lib/supabase/client';
import { SavedContract, ContractValues } from '../../../shared/types';

export interface CreateContractInput {
  templateId: string;
  name: string;
  clientName?: string;
  formData: ContractValues;
  generatedContent?: string;
  tags?: string[];
}

export interface UpdateContractInput {
  name?: string;
  clientName?: string;
  formData?: ContractValues;
  generatedContent?: string;
  status?: 'draft' | 'final' | 'archived';
  tags?: string[];
}

/**
 * Contract service for CRUD operations
 */
export const contractService = {
  /**
   * Get all contracts for the current user
   */
  async getAll(): Promise<SavedContract[]> {
    if (!supabase) {
      // Fallback to localStorage if Supabase is not configured
      const saved = localStorage.getItem('lexdraft_contracts');
      return saved ? JSON.parse(saved) : [];
    }

    const { data, error } = await supabase
      .from('contracts')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch contracts: ${error.message}`);
    }

    return (data || []).map((contract) => ({
      id: contract.id,
      templateId: contract.template_id,
      name: contract.name,
      values: contract.form_data as ContractValues,
      lastModified: new Date(contract.updated_at).getTime(),
      clientName: contract.client_name || undefined,
      status: contract.status as 'draft' | 'final' | 'archived',
      tags: contract.tags || undefined,
    }));
  },

  /**
   * Get a single contract by ID
   */
  async getById(id: string): Promise<SavedContract | null> {
    const { data, error } = await supabase
      .from('contracts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      throw new Error(`Failed to fetch contract: ${error.message}`);
    }

    if (!data) return null;

    return {
      id: data.id,
      templateId: data.template_id,
      name: data.name,
      values: data.form_data as ContractValues,
      lastModified: new Date(data.updated_at).getTime(),
      clientName: data.client_name || undefined,
      status: data.status as 'draft' | 'final' | 'archived',
      tags: data.tags || undefined,
    };
  },

  /**
   * Create a new contract
   */
  async create(input: CreateContractInput): Promise<SavedContract> {
    if (!supabase) {
      // Fallback to localStorage
      const newContract: SavedContract = {
        id: crypto.randomUUID(),
        templateId: input.templateId,
        name: input.name,
        values: input.formData,
        lastModified: Date.now(),
        clientName: input.clientName,
        status: 'draft',
        tags: input.tags,
      };
      const existing = localStorage.getItem('lexdraft_contracts');
      const contracts = existing ? JSON.parse(existing) : [];
      contracts.unshift(newContract);
      localStorage.setItem('lexdraft_contracts', JSON.stringify(contracts));
      return newContract;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { data, error } = await supabase
      .from('contracts')
      .insert({
        user_id: user.id,
        template_id: input.templateId,
        name: input.name,
        client_name: input.clientName || null,
        form_data: input.formData,
        generated_content: input.generatedContent || null,
        tags: input.tags || null,
        status: 'draft',
      })
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create contract: ${error.message}`);
    }

    return {
      id: data.id,
      templateId: data.template_id,
      name: data.name,
      values: data.form_data as ContractValues,
      lastModified: new Date(data.updated_at).getTime(),
      clientName: data.client_name || undefined,
      status: data.status as 'draft' | 'final' | 'archived',
      tags: data.tags || undefined,
    };
  },

  /**
   * Update an existing contract
   */
  async update(id: string, input: UpdateContractInput): Promise<SavedContract> {
    const updateData: any = {};

    if (input.name !== undefined) updateData.name = input.name;
    if (input.clientName !== undefined) updateData.client_name = input.clientName;
    if (input.formData !== undefined) updateData.form_data = input.formData;
    if (input.generatedContent !== undefined) updateData.generated_content = input.generatedContent;
    if (input.status !== undefined) updateData.status = input.status;
    if (input.tags !== undefined) updateData.tags = input.tags;

    const { data, error } = await supabase
      .from('contracts')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update contract: ${error.message}`);
    }

    return {
      id: data.id,
      templateId: data.template_id,
      name: data.name,
      values: data.form_data as ContractValues,
      lastModified: new Date(data.updated_at).getTime(),
      clientName: data.client_name || undefined,
      status: data.status as 'draft' | 'final' | 'archived',
      tags: data.tags || undefined,
    };
  },

  /**
   * Delete a contract
   */
  async delete(id: string): Promise<void> {
    const { error } = await supabase.from('contracts').delete().eq('id', id);

    if (error) {
      throw new Error(`Failed to delete contract: ${error.message}`);
    }
  },

  /**
   * Create a version snapshot of a contract
   */
  async createVersion(contractId: string, formData: ContractValues, generatedContent?: string): Promise<void> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    // Get current version count
    const { count } = await supabase
      .from('contract_versions')
      .select('*', { count: 'exact', head: true })
      .eq('contract_id', contractId);

    const versionNumber = (count || 0) + 1;

    const { error } = await supabase.from('contract_versions').insert({
      contract_id: contractId,
      version_number: versionNumber,
      form_data: formData,
      generated_content: generatedContent || null,
      created_by: user.id,
    });

    if (error) {
      throw new Error(`Failed to create version: ${error.message}`);
    }
  },
};

