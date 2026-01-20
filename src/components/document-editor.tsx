'use client';

import { useState } from 'react';
import type { Document, User } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';
import { History, Share2 } from 'lucide-react';
import { ShareDialog } from './share-dialog';
import { VersionHistorySheet } from './version-history-sheet';
import { currentUser } from '@/lib/data';

interface DocumentEditorProps {
  document: Document;
  onUpdate: (document: Document) => void;
  allUsers: User[];
}

export function DocumentEditor({ document, onUpdate, allUsers }: DocumentEditorProps) {
  const [title, setTitle] = useState(document.title);
  const [content, setContent] = useState(document.content);
  const [isShareOpen, setShareOpen] = useState(false);
  const [isHistoryOpen, setHistoryOpen] = useState(false);
  
  const handleTitleBlur = () => {
    if (title !== document.title) {
      onUpdate({ ...document, title, updatedAt: new Date() });
    }
  };

  const handleContentBlur = () => {
    if (content !== document.content) {
      const newVersion = {
        id: `v-${Date.now()}`,
        timestamp: new Date(),
        content: content,
        author: currentUser,
      };
      onUpdate({ ...document, content, updatedAt: new Date(), versions: [newVersion, ...document.versions] });
    }
  };

  const handleRestoreVersion = (versionContent: string) => {
    setContent(versionContent);
    const newVersion = {
        id: `v-${Date.now()}`,
        timestamp: new Date(),
        content: versionContent,
        author: currentUser,
      };
    onUpdate({ ...document, content: versionContent, updatedAt: new Date(), versions: [newVersion, ...document.versions] });
    setHistoryOpen(false);
  }

  const collaborators = document.permissions.map(p => p.user);

  return (
    <TooltipProvider>
      <div className="flex flex-col h-full bg-card rounded-xl border shadow-sm">
        <header className="flex items-center p-3 md:p-4 border-b gap-4">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground" suppressHydrationWarning>
              Last updated: {new Date(document.updatedAt).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {collaborators.slice(0, 3).map(user => (
                <Tooltip key={user.id}>
                  <TooltipTrigger asChild>
                    <Avatar className="h-8 w-8 border-2 border-card">
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{user.name}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
              {collaborators.length > 3 && (
                 <Tooltip>
                    <TooltipTrigger asChild>
                        <Avatar className="h-8 w-8 border-2 border-card">
                            <AvatarFallback>+{collaborators.length - 3}</AvatarFallback>
                        </Avatar>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{collaborators.slice(3).map(u => u.name).join(', ')}</p>
                    </TooltipContent>
                </Tooltip>
              )}
            </div>
            <Button variant="outline" size="sm" onClick={() => setHistoryOpen(true)}>
              <History className="h-4 w-4 mr-2" />
              History
            </Button>
            <Button size="sm" onClick={() => setShareOpen(true)}>
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </header>
        <div className="flex-1 p-6 md:p-12 overflow-y-auto">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={handleTitleBlur}
              className="text-3xl md:text-4xl font-headline font-bold border-none shadow-none focus-visible:ring-0 px-0 h-auto mb-8 bg-transparent"
              placeholder="Untitled Document"
            />
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onBlur={handleContentBlur}
              className="w-full h-full min-h-[50vh] text-base border-none shadow-none focus-visible:ring-0 resize-none p-0 leading-relaxed bg-transparent"
              placeholder="Start writing your document here..."
            />
        </div>
      </div>
      <ShareDialog 
        isOpen={isShareOpen}
        setOpen={setShareOpen}
        document={document}
        onUpdate={onUpdate}
        allUsers={allUsers}
      />
      <VersionHistorySheet
        isOpen={isHistoryOpen}
        setOpen={setHistoryOpen}
        document={document}
        onRestore={handleRestoreVersion}
      />
    </TooltipProvider>
  );
}
