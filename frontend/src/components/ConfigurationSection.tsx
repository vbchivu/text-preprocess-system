// src/components/ConfigurationSection.tsx

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Settings, Play, Loader2 } from 'lucide-react';
import { useProcessMutation } from '@/hooks/use-api-mutations';
import { ProcessResponse, ProcessPayload } from '@/lib/api';
import { toast as sonner } from 'sonner';

interface ConfigurationSectionProps {
  columns: string[];
  fileId: string;
  onProcessSuccess: (data: ProcessResponse) => void;
}

// Type for managing the configuration of a single column.
interface ColumnConfig {
  isSelected: boolean;  // Should this column be processed?
  createNew: boolean;   // Should we create a new column instead of updating in-place?
  newName: string;      // The name for the new column.
}

const PREPROCESSING_OPTIONS = [
  { id: 'remove_newlines_tabs', label: 'Remove Newlines & Tabs' },
  { id: 'strip_html_tags', label: 'Strip HTML Tags' },
  { id: 'remove_urls', label: 'Remove URLs' },
  { id: 'remove_accented_characters', label: 'Remove Accented Characters' },
  { id: 'expand_contractions', label: 'Expand Contractions' },
  { id: 'convert_to_lowercase', label: 'Convert to Lowercase' },
  { id: 'remove_special_characters', label: 'Remove Special Characters' },
  { id: 'remove_stopwords', label: 'Remove Stopwords' },
  { id: 'lemmatize', label: 'Lemmatize' },
  { id: 'remove_empty_records', label: 'Remove Empty Records' },
];

export const ConfigurationSection = ({ columns, fileId, onProcessSuccess }: ConfigurationSectionProps) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, boolean>>({});
  // State to manage the configuration for each column individually.
  const [columnConfigs, setColumnConfigs] = useState<Record<string, ColumnConfig>>({});

  // Use our custom hook for the processing mutation.
  const { mutate: process, isPending } = useProcessMutation(onProcessSuccess);

  // Initialize or reset the column configurations when the columns prop changes.
  useEffect(() => {
    const initialConfigs = columns.reduce((acc, column) => {
      acc[column] = { isSelected: false, createNew: false, newName: '' };
      return acc;
    }, {} as Record<string, ColumnConfig>);
    setColumnConfigs(initialConfigs);
  }, [columns]);

  // Generic handler to update a specific field for a specific column.
  const handleConfigChange = (column: string, field: keyof ColumnConfig, value: boolean | string) => {
    setColumnConfigs(prev => ({
      ...prev,
      [column]: { ...prev[column], [field]: value }
    }));
  };

  /**
   * Validates input and constructs the new, flexible payload.
   */
  const handleProcessClick = () => {
    const mappings = Object.entries(columnConfigs)
      .filter(([, config]) => config.isSelected) // Filter for only selected columns
      .map(([source, config]) => {
        let mapping: { source: string; new?: boolean | string } = { source };
        if (config.createNew) {
          // If newName is empty, send 'true' for auto-generation. Otherwise, send the name.
          mapping.new = config.newName.trim() || true;
        }
        return mapping;
      });

    if (mappings.length === 0) {
      sonner.warning('No columns selected', { description: 'Please select at least one column to process.' });
      return;
    }

    const payload: ProcessPayload = {
      file_id: fileId,
      options: selectedOptions,
      column_mappings: mappings,
    };

    process(payload);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          2. Configure & Process
        </CardTitle>
        <CardDescription>Select options and configure columns for processing.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Preprocessing Options Section (No changes here) */}
        <div>
          <Label className="text-base font-medium mb-3 block">Preprocessing Options</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PREPROCESSING_OPTIONS.map(({ id, label }) => (
              <div key={id} className="flex items-center space-x-2">
                <Checkbox
                  id={id}
                  checked={selectedOptions[id] || false}
                  onCheckedChange={(checked) => setSelectedOptions(p => ({ ...p, [id]: !!checked }))}
                />
                <Label htmlFor={id} className="text-sm font-normal cursor-pointer">{label}</Label>
              </div>
            ))}
          </div>
        </div>

        {/* Configuration Section */}
        <div>
          <Label className="text-base font-medium mb-3 block">Column Configuration</Label>
          <div className="space-y-4">
            {columns.map((column) => (
              <div key={column} className="p-3 border rounded-md space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={`select-${column}`}
                    checked={columnConfigs[column]?.isSelected || false}
                    onCheckedChange={(checked) => handleConfigChange(column, 'isSelected', !!checked)}
                  />
                  <Label htmlFor={`select-${column}`} className="text-sm font-medium cursor-pointer truncate">{column}</Label>
                </div>
                {/* Conditionally render advanced options only if the column is selected */}
                {columnConfigs[column]?.isSelected && (
                  <div className="pl-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor={`newcol-switch-${column}`} className="text-sm text-muted-foreground">Create new column</Label>
                      <Switch
                        id={`newcol-switch-${column}`}
                        checked={columnConfigs[column]?.createNew || false}
                        onCheckedChange={(checked) => handleConfigChange(column, 'createNew', checked)}
                      />
                    </div>
                    {/* Conditionally render the input field only if 'Create new column' is toggled on */}
                    {columnConfigs[column]?.createNew && (
                      <Input
                        placeholder={`e.g., ${column}_processed`}
                        value={columnConfigs[column]?.newName || ''}
                        onChange={(e) => handleConfigChange(column, 'newName', e.target.value)}
                      />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <Button onClick={handleProcessClick} disabled={isPending} className="w-full">
          {isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Play className="h-4 w-4 mr-2" />}
          {isPending ? 'Processing...' : 'Process Text'}
        </Button>
      </CardContent>
    </Card>
  );
};