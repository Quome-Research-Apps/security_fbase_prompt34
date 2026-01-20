'use server';

import { verifyAndGrantAccess, type VerifyAndGrantAccessInput, type VerifyAndGrantAccessOutput } from '@/ai/flows/permission-audit-access-control';

export async function checkPermissions(input: VerifyAndGrantAccessInput): Promise<VerifyAndGrantAccessOutput> {
    try {
        const result = await verifyAndGrantAccess(input);
        return result;
    } catch (error) {
        console.error('Error calling AI permission flow:', error);
        return {
            accessGranted: false,
            reason: 'An internal error occurred while checking permissions.',
            auditLog: `[ERROR] Failed to check permissions for user ${input.userId} on document ${input.documentId}.`,
        };
    }
}
