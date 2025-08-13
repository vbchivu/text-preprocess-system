// src/components/FileUpload.tsx

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, FileSpreadsheet, Loader2 } from 'lucide-react';
import { useUploadMutation } from '@/hooks/use-api-mutations';
import { UploadResponse } from '@/lib/api';

/**
 * Defines the props for the FileUpload component.
 */
interface FileUploadProps {
  // A callback function to be executed upon a successful file upload.
  onUploadSuccess: (data: UploadResponse) => void;
}

/**
 * A component that allows users to select and upload a CSV file.
 * It uses a custom hook to handle the API mutation and displays UI feedback.
 */
export const FileUpload = ({ onUploadSuccess }: FileUploadProps) => {
  // State to keep track of the file selected by the user.
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // A ref to programmatically trigger the hidden file input element.
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Use our custom hook to get the upload function and the pending status.
  const { mutate: upload, isPending } = useUploadMutation(onUploadSuccess);

  /**
   * Handles the file selection event.
   * Validates that the selected file is a CSV and updates the component's state.
   */
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
        // The error toast will be handled by the mutation hook if an invalid file is uploaded.
        // We can simply ignore non-csv files here.
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
    }
  };

  /**
   * Triggers the file upload mutation if a file is selected.
   */
  const handleUploadClick = () => {
    if (selectedFile) {
      upload(selectedFile);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          1. Upload File
        </CardTitle>
        <CardDescription>Upload your CSV file to begin.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* This div acts as a clickable dropzone area. */}
        <div
          className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          {/* The actual file input is hidden and controlled programmatically. */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileSelect}
            className="hidden"
          />
          {selectedFile ? (
            <div className="space-y-2">
              <FileSpreadsheet className="h-12 w-12 mx-auto text-primary" />
              <p className="text-sm font-medium">{selectedFile.name}</p>
              <p className="text-xs text-muted-foreground">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Click to select a CSV file</p>
            </div>
          )}
        </div>

        <Button
          onClick={handleUploadClick}
          disabled={!selectedFile || isPending}
          className="w-full"
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Upload className="h-4 w-4 mr-2" />
          )}
          {isPending ? 'Uploading...' : 'Upload and Preview'}
        </Button>
      </CardContent>
    </Card>
  );
};