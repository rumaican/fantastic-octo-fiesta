import React, { useState, useMemo } from 'react';
import { SavedContract } from '../../../shared/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../../shared/components/ui/card';
import { Button } from '../../../shared/components/ui/button';
import { FileText, Trash2, Edit, Plus, Calendar } from 'lucide-react';
import { contracts } from '../../../features/templates/data/contracts';
import { motion } from 'framer-motion';
import { SearchBar } from './SearchBar';
import { FilterPanel } from './FilterPanel';
import { useConfirm } from '../../../shared/hooks/useConfirm';
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog';

interface DashboardProps {
  savedContracts: SavedContract[];
  onEdit: (contract: SavedContract) => void;
  onDelete: (id: string) => void;
  onCreateNew: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ savedContracts, onEdit, onDelete, onCreateNew }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const { confirm, confirmState, handleConfirm, handleCancel } = useConfirm();

  const filteredContracts = useMemo(() => {
    return savedContracts.filter((contract) => {
      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        contract.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contract.clientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        Object.values(contract.values).some((v) =>
          String(v).toLowerCase().includes(searchQuery.toLowerCase())
        );

      // Type filter
      const matchesType = selectedType === 'all' || contract.templateId === selectedType;

      // Status filter
      const matchesStatus = selectedStatus === 'all' || contract.status === selectedStatus;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [savedContracts, searchQuery, selectedType, selectedStatus]);

  const handleDeleteClick = async (contract: SavedContract) => {
    const confirmed = await confirm({
      title: 'Usuń umowę',
      message: `Czy na pewno chcesz usunąć umowę "${contract.name}"?`,
      confirmText: 'Usuń',
      cancelText: 'Anuluj',
      variant: 'destructive',
    });

    if (confirmed) {
      onDelete(contract.id);
    }
  };

  return (
    <>
      <div className="space-y-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-[28px] font-semibold tracking-tight text-foreground">Twoje Dokumenty</h2>
            <p className="text-muted-foreground mt-1">Zarządzaj swoimi umowami i twórz nowe.</p>
          </div>
          <Button onClick={onCreateNew} size="lg" className="gap-2 shadow-lg hover:shadow-primary/25">
            <Plus size={18} /> Nowy Dokument
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
          <div className="lg:col-span-1">
            <FilterPanel
              selectedType={selectedType}
              selectedStatus={selectedStatus}
              onTypeChange={setSelectedType}
              onStatusChange={setSelectedStatus}
            />
          </div>
        </div>

        {/* Results count */}
        {filteredContracts.length !== savedContracts.length && (
          <div className="text-sm text-muted-foreground">
            Znaleziono {filteredContracts.length} z {savedContracts.length} umów
          </div>
        )}

        {filteredContracts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto py-20 text-center"
          >
            <div className="bg-white p-12 rounded-2xl border border-dashed border-gray-200 shadow-sm flex flex-col items-center">
              <div className="bg-blue-50 p-4 rounded-full mb-6">
                <FileText className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                {savedContracts.length === 0 ? 'Brak dokumentów' : 'Brak wyników'}
              </h3>
              <p className="text-gray-500 mt-2 mb-8 max-w-sm">
                {savedContracts.length === 0
                  ? 'Gdy utworzysz dokument, pojawi się on w tym miejscu.'
                  : 'Spróbuj zmienić kryteria wyszukiwania lub filtrów.'}
              </p>
              {savedContracts.length === 0 && (
                <Button onClick={onCreateNew} size="lg">
                  Stwórz pierwszy dokument
                </Button>
              )}
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredContracts.map((contract, index) => {
              const template = contracts.find((c) => c.id === contract.templateId);
              return (
                <motion.div
                  key={contract.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="group hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-start mb-4">
                        <div className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wide border border-blue-100">
                          {template?.name || 'Dokument'}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-gray-400 hover:text-red-600 hover:bg-red-50 -mr-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteClick(contract);
                          }}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                      <CardTitle className="text-[19px] leading-snug group-hover:text-primary transition-colors">
                        {contract.name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1.5 mt-3 text-xs font-medium text-gray-400">
                        <Calendar size={12} />
                        Zaktualizowano: {new Date(contract.lastModified).toLocaleDateString('pl-PL', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="mt-auto pt-0">
                      <div className="h-px w-full bg-gray-100 mb-5" />
                      <Button
                        variant="secondary"
                        className="w-full gap-2 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-200"
                        onClick={() => onEdit(contract)}
                      >
                        <Edit size={16} /> Edytuj / Drukuj
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Confirm Dialog */}
      {confirmState.isOpen && confirmState.options && (
        <ConfirmDialog
          isOpen={confirmState.isOpen}
          title={confirmState.options.title}
          message={confirmState.options.message}
          confirmText={confirmState.options.confirmText}
          cancelText={confirmState.options.cancelText}
          variant={confirmState.options.variant}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </>
  );
};

export default Dashboard;
