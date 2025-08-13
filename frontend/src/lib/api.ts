// src/lib/api.ts

/**
 * The base URL for the backend API.
 * It attempts to read from a Vite environment variable, falling back to a local default.
 * This makes it easy to switch between local development and a containerized environment.
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api';

// --- Type Definitions for API Payloads and Responses ---

export interface UploadResponse {
    preview: string;
    columns: string[];
    file_id: string;
}

/**
 * Defines the shape of the payload for the /process endpoint.
 * This is updated to support flexible column mapping.
 */
export interface ProcessPayload {
    file_id: string;
    options: Record<string, boolean>;
    column_mappings: {
        source: string; // The original column name.
        new?: boolean | string; // Optional: true for auto-name, string for custom-name, undefined for in-place.
    }[];
}

export interface ProcessResponse {
    preview: string;
    download_url: string;
    file_id: string;
}

// --- API Functions (No changes needed below this line) ---

export const uploadFile = async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'File upload failed due to a server error.' }));
        throw new Error(errorData.error || 'File upload failed');
    }

    return response.json();
};

export const processData = async (payload: ProcessPayload): Promise<ProcessResponse> => {
    const response = await fetch(`${API_BASE_URL}/process`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Data processing failed due to a server error.' }));
        throw new Error(errorData.error || 'Data processing failed');
    }

    return response.json();
};