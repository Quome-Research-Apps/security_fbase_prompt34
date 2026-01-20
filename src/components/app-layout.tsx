import type React from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuGroup } from '@/components/ui/dropdown-menu';
import { ChevronsUpDown, LogOut, Settings, Users, Check } from 'lucide-react';
import { SidebarNav } from './sidebar-nav';
import type { Document, Folder, Workspace } from '@/lib/data';
import { currentUser } from '@/lib/data';

interface AppLayoutProps {
  children: React.ReactNode;
  workspaces: Workspace[];
  folders: Folder[];
  documents: Document[];
  activeWorkspace: Workspace;
  onSelectWorkspace: (workspace: Workspace) => void;
  onSelectDocument: (documentId: string) => void;
  activeDocumentId?: string | null;
  onCreateNewDocument: (workspaceId: string, folderId: string | null) => void;
}

export function AppLayout({
  children,
  workspaces,
  folders,
  documents,
  activeWorkspace,
  onSelectWorkspace,
  onSelectDocument,
  activeDocumentId,
  onCreateNewDocument,
}: AppLayoutProps) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-2">
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-primary"
                    >
                    <path
                        d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="currentColor"
                        fillOpacity="0.1"
                    />
                    <path
                        d="M14 2V8H20"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                <h1 className="text-xl font-headline font-bold">CollabDocs</h1>
            </div>
            <SidebarTrigger className="hidden md:flex" />
          </div>
          <WorkspaceSwitcher 
            workspaces={workspaces} 
            activeWorkspace={activeWorkspace} 
            onSelectWorkspace={onSelectWorkspace} 
          />
        </SidebarHeader>
        <SidebarContent>
            <SidebarNav 
                folders={folders} 
                documents={documents}
                onSelectDocument={onSelectDocument} 
                activeDocumentId={activeDocumentId}
                onCreateNewDocument={(folderId) => onCreateNewDocument(activeWorkspace.id, folderId)}
            />
        </SidebarContent>
        <SidebarFooter>
          <UserMenu />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 md:p-6 h-full min-h-screen">
            {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

function WorkspaceSwitcher({ workspaces, activeWorkspace, onSelectWorkspace }: { workspaces: Workspace[], activeWorkspace: Workspace, onSelectWorkspace: (workspace: Workspace) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-full justify-between">
            <span className="truncate">{activeWorkspace.name}</span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[var(--sidebar-width)] p-2" align="start">
        <DropdownMenuGroup>
        {workspaces.map(ws => (
          <DropdownMenuItem key={ws.id} onClick={() => onSelectWorkspace(ws)}>
            <span className="flex-1">{ws.name}</span>
            {ws.id === activeWorkspace.id && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function UserMenu() {
    return (
        <div className="p-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="w-full justify-start gap-2 px-2 h-auto">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
                            <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="text-left">
                            <p className="text-sm font-medium truncate">{currentUser.name}</p>
                            <p className="text-xs text-muted-foreground">Free Plan</p>
                        </div>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[calc(var(--sidebar-width)_-_1rem)] mb-2" align="end" side="top">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <Users className="mr-2 h-4 w-4" />
                        <span>Manage Team</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
