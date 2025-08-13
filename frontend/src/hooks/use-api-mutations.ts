// src/hooks/use-api-mutations.ts

import { useMutation } from '@tanstack/react-query';
import { toast as sonner } from 'sonner';
import {
    uploadFile,
    processData,
    UploadResponse,
    ProcessPayload,
    ProcessResponse,
} from '@/lib/api';

/**
 * Custom hook for the file upload mutation.
 *
 * This hook uses TanStack Query's `useMutation` to manage the entire lifecycle
 * of the file upload process. It automatically handles the loading state (`isPending`),
 * and provides callbacks for success and error events.
 *
 * @param onSuccessCallback A function to be called with the API response data upon successful upload.
 * @returns The mutation object from TanStack Query, including the `mutate` function and status flags.
 */
export const useUploadMutation = (
    onSuccessCallback: (data: UploadResponse) => void
) => {
    return useMutation({
        // The actual async function that performs the API call.
        mutationFn: (file: File) => uploadFile(file),

        // This function runs upon a successful API response.
        onSuccess: (data) => {
            sonner.success('File uploaded successfully', {
                description: 'You can now configure the preprocessing options.',
            });
            // Pass the data back to the component to update its state.
            onSuccessCallback(data);
        },

        // This function runs if the API call throws an error.
        onError: (error: Error) => {
            sonner.error('Upload Failed', {
                description: error.message || 'An unknown error occurred.',
            });
        },
    });
};

/**
 * Custom hook for the data process mutation.
 *
 * Similar to the upload hook, this manages the entire data processing API call.
 *
 * @param onSuccessCallback A function to be called with the API response data upon successful processing.
 * @returns The mutation object from TanStack Query.
 */
export const useProcessMutation = (
    onSuccessCallback: (data: ProcessResponse) => void
) => {
    return useMutation({
        mutationFn: (payload: ProcessPayload) => processData(payload),

        onSuccess: (data) => {
            sonner.success('Processing complete', {
                description: 'Your data has been successfully processed.',
            });
            onSuccessCallback(data);
        },

        onError: (error: Error) => {
            sonner.error('Processing Failed', {
                description: error.message || 'An unknown error occurred.',
            });
        },
    });
};