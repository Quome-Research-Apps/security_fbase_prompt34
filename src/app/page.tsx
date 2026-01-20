'use client';

import { useState } from 'react';
import type { Document, Folder, Workspace } from '@/lib/data';
import { documents as initialDocuments, folders as initialFolders, workspaces as initialWorkspaces, users, currentUser } from '@/lib/data';
import { AppLayout } from '@/components/app-layout';
import { DocumentEditor } from '@/components/document-editor';
import { WelcomeScreen } from '@/components/welcome-screen';

export default function Home() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>(initialWorkspaces);
  const [folders, setFolders] = useState<Folder[]>(initialFolders);
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace>(workspaces[0]);
  const [activeDocument, setActiveDocument] = useState<Document | null>(null);

  const handleSelectDocument = (docId: string) => {
    const doc = documents.find(d => d.id === docId);
    setActiveDocument(doc || null);
  };

  const updateDocument = (updatedDoc: Document) => {
    setDocuments(docs => docs.map(d => d.id === updatedDoc.id ? updatedDoc : d));
    setActiveDocument(updatedDoc);
  };

  const handleCreateNewDocument = (workspaceId: string, folderId: string | null) => {
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      title: 'Untitled Document',
      content: '',
      folderId: folderId,
      workspaceId: workspaceId,
      createdAt: new Date(),
      updatedAt: new Date(),
      permissions: [{ user: currentUser, role: 'editor' }],
      isPublic: false,
      versions: [{
        id: `v-${Date.now()}`,
        author: currentUser,
        content: '',
        timestamp: new Date(),
      }],
    };
    setDocuments(docs => [...docs, newDoc]);
    setActiveDocument(newDoc);
  };

  const handleSelectWorkspace = (workspace: Workspace) => {
    setActiveWorkspace(workspace);
    setActiveDocument(null);
  };

  return (
    <AppLayout
      workspaces={workspaces}
      folders={folders.filter(f => f.workspaceId === activeWorkspace.id)}
      documents={documents.filter(d => d.workspaceId === activeWorkspace.id)}
      activeWorkspace={activeWorkspace}
      onSelectWorkspace={handleSelectWorkspace}
      onSelectDocument={handleSelectDocument}
      activeDocumentId={activeDocument?.id}
      onCreateNewDocument={handleCreateNewDocument}
    >
      {activeDocument ? (
        <DocumentEditor
          key={activeDocument.id}
          document={activeDocument}
          onUpdate={updateDocument}
          allUsers={users}
        />
      ) : (
        <WelcomeScreen />
      )}
    </AppLayout>
  );
}
