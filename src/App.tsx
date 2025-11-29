import React, { useState, useMemo, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { contracts } from './features/templates/data/contracts';
import { ContractValues, SavedContract } from './shared/types';
import ContractForm from './features/contracts/components/ContractForm';
import ContractPreview from './features/contracts/components/ContractPreview';
import Dashboard from './features/dashboard/components/Dashboard';
import { generateContractText } from './shared/utils/contract';
import { Scale, ChevronLeft } from 'lucide-react';
import { Button } from './shared/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ErrorBoundary } from './shared/components/ErrorBoundary';
import { ToastProvider } from './shared/components/ToastProvider';

console.log('📦 App.tsx: Module loaded');
console.log('📦 Contracts available:', contracts?.length || 0);
console.log('📦 Contracts:', contracts);

// Create a query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

type ViewMode = 'dashboard' | 'editor';

const AppContent: React.FC = () => {
  console.log('🎨 AppContent: Component rendering');
  console.log('🎨 Contracts check:', contracts?.length, contracts);
  
  if (!contracts || contracts.length === 0) {
    console.error('❌ No contracts available!');
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h1>Error: No contracts loaded</h1>
        <p>Contracts array is empty or undefined</p>
      </div>
    );
  }
  
  const [view, setView] = useState<ViewMode>('dashboard');
  const [selectedContractId, setSelectedContractId] = useState<string>(contracts[0]?.id || '');
  const [generatedContent, setGeneratedContent] = useState<string>("");
  const [formValues, setFormValues] = useState<ContractValues | null>(null);
  
  // Persistence State
  const [savedContracts, setSavedContracts] = useState<SavedContract[]>([]);
  const [editingContractId, setEditingContractId] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    console.log('💾 Loading from localStorage');
    const saved = localStorage.getItem('lexdraft_contracts');
    if (saved) {
      try {
        setSavedContracts(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved contracts", e);
      }
    }
  }, []);

  // Save to local storage whenever list changes
  useEffect(() => {
    localStorage.setItem('lexdraft_contracts', JSON.stringify(savedContracts));
  }, [savedContracts]);

  const currentContract = useMemo(() => {
    console.log('🔍 Finding contract for ID:', selectedContractId);
    const found = contracts.find((c) => c.id === selectedContractId) || contracts[0];
    console.log('🔍 Found contract:', found?.name || 'none');
    return found;
  }, [selectedContractId]);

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
    if (window.confirm("Czy na pewno chcesz usunąć ten szkic?")) {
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

  console.log('🎨 AppContent: About to render JSX, view=', view);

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

const App: React.FC = () => {
  console.log('🚀 App: Component mounting');
  
  try {
    return (
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <ToastProvider>
            <AppContent />
          </ToastProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    );
  } catch (error) {
    console.error('❌ App: Error during render', error);
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h1>Error loading app</h1>
        <pre>{String(error)}</pre>
      </div>
    );
  }
};

export default App;
