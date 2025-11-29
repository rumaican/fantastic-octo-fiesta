import React, { useState, useMemo, useEffect } from 'react';
import { contracts } from './data/contracts';
import { ContractValues, SavedContract } from './types';
import ContractForm from './components/ContractForm';
import ContractPreview from './components/ContractPreview';
import Dashboard from './components/Dashboard';
import { generateContractText } from './lib/utils';
import { Scale, ChevronLeft } from 'lucide-react';
import { Button } from './components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'dashboard' | 'editor';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('dashboard');
  const [selectedContractId, setSelectedContractId] = useState<string>(contracts[0].id);
  const [generatedContent, setGeneratedContent] = useState<string>("");
  const [formValues, setFormValues] = useState<ContractValues | null>(null);
  
  // Persistence State
  const [savedContracts, setSavedContracts] = useState<SavedContract[]>([]);
  const [editingContractId, setEditingContractId] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('lexdraft_contracts');
    if (saved) {
      try {
        setSavedContracts(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved contracts");
      }
    }
  }, []);

  // Save to local storage whenever list changes
  useEffect(() => {
    localStorage.setItem('lexdraft_contracts', JSON.stringify(savedContracts));
  }, [savedContracts]);

  const currentContract = useMemo(
    () => contracts.find((c) => c.id === selectedContractId) || contracts[0],
    [selectedContractId]
  );

  const handleCreateNew = () => {
    setEditingContractId(null);
    setFormValues(null);
    setGeneratedContent("");
    setSelectedContractId(contracts[0].id);
    setView('editor');
  };

  const handleEditContract = (contract: SavedContract) => {
    setEditingContractId(contract.id);
    setSelectedContractId(contract.templateId);
    setFormValues(contract.values);
    // Auto generate preview for smoother UX
    const schema = contracts.find(c => c.id === contract.templateId);
    if (schema) {
      setGeneratedContent(generateContractText(schema.template, contract.values));
    }
    setView('editor');
  };

  const handleDeleteContract = (id: string) => {
    if (confirm("Czy na pewno chcesz usunąć ten szkic?")) {
      setSavedContracts(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleSaveDraft = (values: ContractValues) => {
    const now = Date.now();
    const newContract: SavedContract = {
      id: editingContractId || crypto.randomUUID(),
      templateId: selectedContractId,
      name: `${currentContract.name} - ${new Date().toLocaleDateString('pl-PL')}`,
      values: values,
      lastModified: now
    };

    setSavedContracts(prev => {
      const exists = prev.find(c => c.id === newContract.id);
      if (exists) {
        return prev.map(c => c.id === newContract.id ? newContract : c);
      }
      return [newContract, ...prev];
    });

    setEditingContractId(newContract.id);
    alert("Szkic został zapisany!");
  };

  const handleContractTypeChange = (newId: string) => {
    setSelectedContractId(newId);
    setGeneratedContent(""); 
    setFormValues(null); 
    setEditingContractId(null); 
  };

  const handleGenerate = (values: ContractValues) => {
    setFormValues(values);
    const text = generateContractText(currentContract.template, values);
    setGeneratedContent(text);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 lg:px-10 py-3 flex items-center justify-between shadow-sm transition-all duration-200">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-xl shadow-sm">
             <Scale className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-none tracking-tight">LexDraft</h1>
          </div>
        </div>
        
        {view === 'editor' && (
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setView('dashboard')}
            className="text-muted-foreground font-medium hover:text-foreground"
          >
            <ChevronLeft className="mr-1 h-4 w-4" /> Powrót
          </Button>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-8 lg:px-10 pt-8 pb-12">
        
        <AnimatePresence mode="wait">
          {view === 'dashboard' ? (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Dashboard 
                savedContracts={savedContracts}
                onCreateNew={handleCreateNew}
                onEdit={handleEditContract}
                onDelete={handleDeleteContract}
              />
            </motion.div>
          ) : (
            <motion.div 
              key="editor"
              className="flex flex-col lg:flex-row gap-12"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Left Column: Form */}
              <div className="w-full lg:w-[400px] xl:w-[440px] flex-shrink-0">
                <ContractForm 
                  schema={currentContract} 
                  initialValues={formValues}
                  onGenerate={handleGenerate}
                  onSave={handleSaveDraft}
                  onSchemaChange={handleContractTypeChange}
                />
              </div>

              {/* Right Column: Preview */}
              <div className="flex-1 min-w-0">
                <ContractPreview 
                  content={generatedContent || currentContract.template.replace(/{{(.*?)}}/g, "______")} 
                  isPlaceholder={!generatedContent}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
};

export default App;