// src/pages/Index.tsx

import { useState } from 'react';
import { FileUpload } from '@/components/FileUpload';
import { ConfigurationSection } from '@/components/ConfigurationSection';
import { DataPreview } from '@/components/DataPreview';
import { Explanations } from '@/components/Explanations';
import { UploadResponse, ProcessResponse } from '@/lib/api';

const parsePreviewData = (preview: string | null | undefined): any[] => {
  if (!preview) return [];
  try {
    return JSON.parse(preview);
  } catch (error) {
    console.error("Failed to parse preview data:", error);
    return [];
  }
};

export default function Index() {
  const [uploadData, setUploadData] = useState<UploadResponse | null>(null);
  const [processData, setProcessData] = useState<ProcessResponse | null>(null);

  const handleUploadSuccess = (data: UploadResponse) => {
    setUploadData(data);
    setProcessData(null);
  };

  const handleProcessSuccess = (data: ProcessResponse) => {
    setProcessData(data);
  };

  const previewData = processData ? parsePreviewData(processData.preview) : uploadData ? parsePreviewData(uploadData.preview) : [];
  const downloadUrl = processData?.download_url;

  return (
    <main className="container mx-auto py-12 px-4">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold tracking-tight">Text Preprocessing Tool</h1>
        <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
          Upload a CSV, configure your steps, and get cleaned data instantly.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 space-y-8">
          <FileUpload onUploadSuccess={handleUploadSuccess} />
          {uploadData && (
            <ConfigurationSection
              columns={uploadData.columns}
              fileId={uploadData.file_id}
              onProcessSuccess={handleProcessSuccess}
            />
          )}
        </div>

        <div className="lg:col-span-2 space-y-8">
          <DataPreview
            key={processData ? processData.file_id : uploadData?.file_id}
            data={previewData}
            downloadUrl={downloadUrl}
          />
          <Explanations />
        </div>
      </div>
    </main>
  );
}