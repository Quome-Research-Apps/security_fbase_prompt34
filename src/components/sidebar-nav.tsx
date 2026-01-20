'use client';

import * as React from 'react';
import type { Document, Folder } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
} from '@/components/ui/sidebar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronRight, File, Folder as FolderIcon, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarNavProps {
  folders: Folder[];
  documents: Document[];
  onSelectDocument: (documentId: string) => void;
  activeDocumentId?: string | null;
  onCreateNewDocument: (folderId: string | null) => void;
}

export function SidebarNav({ folders, documents, onSelectDocument, activeDocumentId, onCreateNewDocument }: SidebarNavProps) {
  const rootFolders = folders.filter(f => f.parentId === null);
  const rootDocuments = documents.filter(d => d.folderId === null);
  
  return (
    <SidebarGroup>
      <SidebarGroupLabel className="flex justify-between items-center">
        <span>Documents</span>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onCreateNewDocument(null)}>
            <Plus className="h-4 w-4" />
        </Button>
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {rootFolders.map(folder => (
            <FolderItem 
              key={folder.id}
              folder={folder}
              folders={folders}
              documents={documents}
              onSelectDocument={onSelectDocument}
              activeDocumentId={activeDocumentId}
              onCreateNewDocument={onCreateNewDocument}
              level={0}
            />
          ))}
          {rootDocuments.map(doc => (
            <DocumentItem 
              key={doc.id}
              document={doc}
              onSelectDocument={onSelectDocument}
              activeDocumentId={activeDocumentId}
              level={0}
            />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

interface FolderItemProps extends SidebarNavProps {
  folder: Folder;
  level: number;
}

function FolderItem({ folder, folders, documents, onSelectDocument, activeDocumentId, onCreateNewDocument, level }: FolderItemProps) {
  const childFolders = folders.filter(f => f.parentId === folder.id);
  const childDocuments = documents.filter(doc => doc.folderId === folder.id);

  return (
    <SidebarMenuItem>
      <Collapsible>
        <div className="flex items-center">
            <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className="flex-1 justify-start h-8 px-2 gap-2 group">
                    <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90"/>
                    <FolderIcon className="h-4 w-4 text-muted-foreground"/>
                    <span className="font-normal truncate">{folder.name}</span>
                </Button>
            </CollapsibleTrigger>
            <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={() => onCreateNewDocument(folder.id)}>
                <Plus className="h-4 w-4" />
            </Button>
        </div>
        <CollapsibleContent>
          <SidebarMenuSub style={{ marginLeft: `${level * 1}rem`}}>
            {childFolders.map(childFolder => (
              <FolderItem 
                key={childFolder.id}
                folder={childFolder}
                folders={folders}
                documents={documents}
                onSelectDocument={onSelectDocument}
                activeDocumentId={activeDocumentId}
                onCreateNewDocument={onCreateNewDocument}
                level={level + 1}
              />
            ))}
            {childDocuments.map(doc => (
              <DocumentItem 
                key={doc.id}
                document={doc}
                onSelectDocument={onSelectDocument}
                activeDocumentId={activeDocumentId}
                level={level + 1}
              />
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
    </SidebarMenuItem>
  );
}

interface DocumentItemProps {
  document: Document;
  onSelectDocument: (documentId: string) => void;
  activeDocumentId?: string | null;
  level: number;
}

function DocumentItem({ document, onSelectDocument, activeDocumentId, level }: DocumentItemProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        onClick={() => onSelectDocument(document.id)}
        isActive={activeDocumentId === document.id}
        className="w-full"
      >
        <File className="text-muted-foreground" />
        <span className="truncate">{document.title}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
