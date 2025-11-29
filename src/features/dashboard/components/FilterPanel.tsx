import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/components/ui/card';
import { Select } from '../../../shared/components/ui/select';
import { Filter } from 'lucide-react';
import { contracts } from '../../../features/templates/data/contracts';

interface FilterPanelProps {
  selectedType: string;
  selectedStatus: string;
  onTypeChange: (type: string) => void;
  onStatusChange: (status: string) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  selectedType,
  selectedStatus,
  onTypeChange,
  onStatusChange,
}) => {
  const contractOptions = [
    { value: 'all', label: 'Wszystkie typy' },
    ...contracts.map((c) => ({ value: c.id, label: c.name })),
  ];

  const statusOptions = [
    { value: 'all', label: 'Wszystkie statusy' },
    { value: 'draft', label: 'Szkice' },
    { value: 'final', label: 'Finalne' },
    { value: 'archived', label: 'Zarchiwizowane' },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-600" />
          <CardTitle className="text-lg">Filtry</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Typ umowy
          </label>
          <Select
            value={selectedType}
            onValueChange={onTypeChange}
            options={contractOptions}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Status
          </label>
          <Select
            value={selectedStatus}
            onValueChange={onStatusChange}
            options={statusOptions}
          />
        </div>
      </CardContent>
    </Card>
  );
};


