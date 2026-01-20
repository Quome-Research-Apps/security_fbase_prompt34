'use server';

/**
 * @fileOverview AI-powered permission audit and access control flow.
 *
 * - verifyAndGrantAccess - Verifies user permissions and grants access to documents, logging the access for auditing.
 * - VerifyAndGrantAccessInput - The input type for the verifyAndGrantAccess function.
 * - VerifyAndGrantAccessOutput - The return type for the verifyAndGrantAccess function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyAndGrantAccessInputSchema = z.object({
  userId: z.string().describe('The ID of the user requesting access.'),
  documentId: z.string().describe('The ID of the document to access.'),
  permissionType: z.enum(['view', 'edit']).describe('The type of permission being requested (view or edit).'),
  workspaceId: z.string().describe('The ID of the workspace containing the document.'),
  userRole: z.string().describe('The role of the user within the workspace (e.g., admin, editor, viewer).'),
});
export type VerifyAndGrantAccessInput = z.infer<typeof VerifyAndGrantAccessInputSchema>;

const VerifyAndGrantAccessOutputSchema = z.object({
  accessGranted: z.boolean().describe('Whether access was granted or denied.'),
  reason: z.string().describe('The reason for granting or denying access.'),
  auditLog: z.string().describe('A log entry detailing who was granted which permissions and why.'),
});
export type VerifyAndGrantAccessOutput = z.infer<typeof VerifyAndGrantAccessOutputSchema>;

export async function verifyAndGrantAccess(input: VerifyAndGrantAccessInput): Promise<VerifyAndGrantAccessOutput> {
  return verifyAndGrantAccessFlow(input);
}

const verifyAndGrantAccessPrompt = ai.definePrompt({
  name: 'verifyAndGrantAccessPrompt',
  input: {schema: VerifyAndGrantAccessInputSchema},
  output: {schema: VerifyAndGrantAccessOutputSchema},
  prompt: `You are an AI access control agent. You have been tasked to help decide whether a user should be granted access to a document.

  Based on the user's ID ({{{userId}}}), the document's ID ({{{documentId}}}), the requested permission type ({{{permissionType}}}), the workspace ID ({{{workspaceId}}}), and the user's role ({{{userRole}}}), determine whether to grant access.

  Consider the following:
  - Workspace administrators should always have edit access.
  - Editors should have edit access.
  - Viewers should have view access.
  - Users should only be able to edit documents in their workspace.
  - Public links bypass all other checks

  Your response must contain whether access was granted, the reasoning for granting or denying access, and a detailed audit log.

  Respond in JSON format.
  {
    "accessGranted": boolean,
    "reason": string,
    "auditLog": string
  }`,
});

const verifyAndGrantAccessFlow = ai.defineFlow(
  {
    name: 'verifyAndGrantAccessFlow',
    inputSchema: VerifyAndGrantAccessInputSchema,
    outputSchema: VerifyAndGrantAccessOutputSchema,
  },
  async input => {
    const {output} = await verifyAndGrantAccessPrompt(input);
    return output!;
  }
);
