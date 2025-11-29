import React, { useEffect, useCallback } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ContractSchema, ContractValues } from '../types';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Select } from './ui/select';
import { Eraser, Wand2, Save } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { contracts } from '../data/contracts';

interface ContractFormProps {
  schema: ContractSchema;
  initialValues?: ContractValues | null;
  onGenerate: (values: ContractValues) => void;
  onSave: (values: ContractValues) => void;
  onSchemaChange: (schemaId: string) => void;
}

const ContractForm: React.FC<ContractFormProps> = ({ schema, initialValues, onGenerate, onSave, onSchemaChange }) => {
  // Dynamically build Zod schema
  const validationSchema = z.object(
    schema.fields.reduce((acc, field) => {
      if (field.type === 'number') {
        acc[field.key] = z.coerce.number().min(0, "Wartość musi być dodatnia");
      } else if (field.type === 'date') {
        acc[field.key] = z.string().min(1, "Data jest wymagana");
      } else {
        acc[field.key] = z.string().min(1, "To pole jest wymagane");
      }
      return acc;
    }, {} as Record<string, any>)
  );

  const { register, handleSubmit, reset, getValues, watch, formState: { errors } } = useForm<ContractValues>({
    resolver: zodResolver(validationSchema),
    defaultValues: initialValues || {},
  });

  // Debounced Real-time Updates
  // We use a ref to store the timer to clear it on unmount or re-render
  const debounceTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const subscription = watch((value) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      
      debounceTimerRef.current = setTimeout(() => {
        // Cast to ContractValues because watch returns Partial<ContractValues>
        // and onGenerate expects ContractValues. In a real app we might validate first.
        onGenerate(value as ContractValues);
      }, 300); // 300ms delay
    });
    return () => {
      subscription.unsubscribe();
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [watch, onGenerate]);

  // Reset form when schema or initialValues changes
  useEffect(() => {
    if (initialValues) {
      reset(initialValues);
    } else {
      reset({});
    }
  }, [schema.id, initialValues, reset]);

  const onSubmit: SubmitHandler<ContractValues> = (data) => {
    // Immediate generation on button click (redundant with watch, but good for UX confirmation)
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    onGenerate(data);
  };

  const handleSave = () => {
    const currentValues = getValues();
    onSave(currentValues);
  };

  const contractOptions = contracts.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  return (
    <div className="space-y-6">
      {/* Configuration Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border-border shadow-sm">
          <CardHeader className="pb-3 pt-6 px-6">
            <CardTitle className="text-lg">Typ dokumentu</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 px-6 pb-6">
            <Select 
              value={schema.id} 
              onValueChange={onSchemaChange} 
              options={contractOptions} 
              placeholder="Wybierz typ umowy"
            />
          </CardContent>
        </Card>
      </motion.div>

      {/* Form Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card className="border-border shadow-sm overflow-hidden">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg">Dane umowy</CardTitle>
              <Button 
                type="button" 
                variant="ghost" 
                size="sm" 
                onClick={() => reset()} 
                className="text-muted-foreground hover:text-red-500"
                title="Wyczyść formularz"
              >
                <Eraser size={14} className="mr-1" /> Wyczyść
              </Button>
            </div>
            <CardDescription>
              Uzupełnij poniższe pola, aby wygenerować dokument.
            </CardDescription>
          </CardHeader>
          
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="space-y-5 pt-6">
              {schema.fields.map((field) => (
                <div key={field.key} className="grid gap-2">
                  <Label htmlFor={field.key} className={cn("text-sm font-medium text-gray-700", errors[field.key] ? "text-red-500" : "")}>
                    {field.label}
                  </Label>
                  
                  {field.type === 'textarea' ? (
                    <Textarea
                      id={field.key}
                      placeholder={field.placeholder || "Wpisz szczegóły..."}
                      className={errors[field.key] ? "border-red-500 focus-visible:ring-red-500" : ""}
                      {...register(field.key)}
                    />
                  ) : (
                    <Input
                      id={field.key}
                      type={field.type}
                      placeholder={field.placeholder}
                      className={errors[field.key] ? "border-red-500 focus-visible:ring-red-500" : ""}
                      {...register(field.key)}
                      onKeyDown={(e) => {
                        if (field.type === 'number' && ['e', 'E', '+', '-'].includes(e.key)) {
                          e.preventDefault();
                        }
                      }}
                    />
                  )}
                  
                  {errors[field.key] && (
                    <motion.span 
                      initial={{ opacity: 0, height: 0 }} 
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-xs text-red-500 font-medium"
                    >
                      {errors[field.key]?.message as string}
                    </motion.span>
                  )}
                </div>
              ))}
            </CardContent>
            
            <div className="flex flex-col sm:flex-row gap-3 p-6 pt-2 border-t border-gray-100 bg-gray-50/30">
              <Button type="button" variant="secondary" onClick={handleSave} className="flex-1 gap-2">
                <Save size={16} /> Zapisz szkic
              </Button>
              <Button type="submit" className="flex-1 gap-2 shadow-md shadow-primary/20">
                <Wand2 size={16} /> Generuj
              </Button>
            </div>
          </form>
        </Card>
      </motion.div>
    </div>
  );
};

export default ContractForm;