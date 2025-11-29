export type ContractFieldType = "text" | "textarea" | "number" | "date";

export interface ContractField {
  key: string;
  label: string;
  placeholder?: string;
  type: ContractFieldType;
}

export interface ContractSchema {
  id: string;
  name: string;
  description?: string;
  fields: ContractField[];
  template: string;
}

export type ContractValues = Record<string, string | number>;

export interface SavedContract {
  id: string;
  templateId: string;
  name: string;
  values: ContractValues;
  lastModified: number;
  clientName?: string;
  status?: 'draft' | 'final' | 'archived';
  tags?: string[];
}

// Database types (for Supabase)
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          firm_name: string | null;
          email: string;
          phone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          firm_name?: string | null;
          email: string;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          firm_name?: string | null;
          email?: string;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      contracts: {
        Row: {
          id: string;
          user_id: string;
          template_id: string;
          name: string;
          client_name: string | null;
          status: 'draft' | 'final' | 'archived';
          form_data: Record<string, any>;
          generated_content: string | null;
          tags: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          template_id: string;
          name: string;
          client_name?: string | null;
          status?: 'draft' | 'final' | 'archived';
          form_data: Record<string, any>;
          generated_content?: string | null;
          tags?: string[] | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          template_id?: string;
          name?: string;
          client_name?: string | null;
          status?: 'draft' | 'final' | 'archived';
          form_data?: Record<string, any>;
          generated_content?: string | null;
          tags?: string[] | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      contract_versions: {
        Row: {
          id: string;
          contract_id: string;
          version_number: number;
          form_data: Record<string, any>;
          generated_content: string | null;
          created_at: string;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          contract_id: string;
          version_number: number;
          form_data: Record<string, any>;
          generated_content?: string | null;
          created_at?: string;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          contract_id?: string;
          version_number?: number;
          form_data?: Record<string, any>;
          generated_content?: string | null;
          created_at?: string;
          created_by?: string | null;
        };
      };
      templates: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          description: string | null;
          fields: Record<string, any>;
          template_text: string;
          is_public: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          name: string;
          description?: string | null;
          fields: Record<string, any>;
          template_text: string;
          is_public?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          name?: string;
          description?: string | null;
          fields?: Record<string, any>;
          template_text?: string;
          is_public?: boolean;
          created_at?: string;
        };
      };
    };
  };
}


