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
}