// src/components/DataPreview.tsx

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Download, Eye, Info } from 'lucide-react';

/**
 * Defines the props for the DataPreview component.
 */
interface DataPreviewProps {
  // The array of data objects to display.
  data: any[];
  // The optional URL for downloading the processed file.
  downloadUrl?: string;
}

/**
 * A component to display a preview of the data in a table.
 * It handles the initial empty state and conditionally shows a download button.
 * This component requires no changes as its props interface remains valid.
 */
export const DataPreview = ({ data, downloadUrl }: DataPreviewProps) => {
  // The base URL for the backend API, used to construct the full download link.
  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

  // --- Handles the initial empty state ---
  if (!data || data.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Data Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-48 border-2 border-dashed border-border rounded-lg">
            <Info className="h-8 w-8 mb-2" />
            <p>No data to preview yet.</p>
            <p className="text-sm">Upload a file to see its contents here.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // --- Renders the data when it's available ---
  const columns = Object.keys(data[0]);
  const displayData = data.slice(0, 10); // Limits the preview to 10 rows.

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Data Preview
            </CardTitle>
            <CardDescription>
              Showing first {displayData.length} rows.
            </CardDescription>
          </div>
          {/* --- Displays the download button only when a URL is present --- */}
          {downloadUrl && (
            <Button asChild size="sm">
              <a href={`${API_URL}${downloadUrl}`} download>
                <Download className="h-4 w-4 mr-2" />
                Download Processed File
              </a>
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((column) => (
                  <TableHead key={column} className="whitespace-nowrap">
                    {column}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayData.map((row, index) => (
                <TableRow key={index}>
                  {columns.map((column) => (
                    <TableCell key={column} className="max-w-xs truncate">
                      {String(row[column] ?? '')}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};