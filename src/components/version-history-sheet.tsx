'use client';

import type { Document } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History, Eye } from 'lucide-react';
import { Badge } from './ui/badge';

interface VersionHistorySheetProps {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  document: Document;
  onRestore: (content: string) => void;
}

export function VersionHistorySheet({ isOpen, setOpen, document, onRestore }: VersionHistorySheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="sm:max-w-md w-full">
        <SheetHeader>
          <SheetTitle className="font-headline">Version History</SheetTitle>
          <SheetDescription className="truncate">
            Review and restore versions of "{document.title}".
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-8rem)] mt-4 -mx-6">
          <div className="space-y-1 px-6">
            {document.versions.map((version, index) => (
              <div key={version.id} className="p-3 border-b hover:bg-muted/50 transition-colors rounded-md">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={version.author.avatarUrl} alt={version.author.name} />
                      <AvatarFallback>{version.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <span className="text-sm font-medium">{version.author.name}</span>
                        <p className="text-xs text-muted-foreground" suppressHydrationWarning>
                            {new Date(version.timestamp).toLocaleString()}
                        </p>
                    </div>
                  </div>
                  {index === 0 && <Badge variant="outline">Current</Badge>}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {version.content.substring(0, 100) || '[Empty content]'}
                </p>
                <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" disabled>
                        <Eye className="h-4 w-4 mr-2"/>
                        Preview
                    </Button>
                     <Button size="sm" onClick={() => onRestore(version.content)} disabled={index === 0}>
                        <History className="h-4 w-4 mr-2"/>
                        Restore
                    </Button>
                </div>
              </div>
            ))}
            {document.versions.length === 0 && (
                <div className="text-center py-10 text-muted-foreground">
                    <p>No version history available.</p>
                </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
