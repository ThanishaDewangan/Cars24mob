export type FieldType = 'text' | 'date';

export interface FieldConfig {
  type: FieldType;
  label: string;
  placeholder?: string;
  renderOrder: number;
}

export const searchConfig: Record<string, FieldConfig> = {
  firstName: {
    type: 'text',
    label: 'First Name',
    placeholder: 'Enter first name',
    renderOrder: 1
  },
  lastName: {
    type: 'text',
    label: 'Last Name',
    placeholder: 'Enter last name',
    renderOrder: 2
  },
  dateOfBirth: {
    type: 'date',
    label: 'Date of Birth',
    placeholder: 'YYYY-MM-DD',
    renderOrder: 3
  }
};


