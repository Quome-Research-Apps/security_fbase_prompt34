'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Document, Permission, User } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Globe, Link as LinkIcon, Loader2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { checkPermissions } from '@/lib/actions';
import { currentUser } from '@/lib/data';
import { ScrollArea } from './ui/scroll-area';

interface ShareDialogProps {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  document: Document;
  onUpdate: (document: Document) => void;
  allUsers: User[];
}

export function ShareDialog({ isOpen, setOpen, document, onUpdate, allUsers }: ShareDialogProps) {
  const { toast } = useToast();
  const [isPublic, setIsPublic] = useState(document.isPublic);
  const [permissions, setPermissions] = useState<Permission[]>(document.permissions);
  const [isProcessing, setIsProcessing] = useState(false);
  const [publicLink, setPublicLink] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPublicLink(`${window.location.origin}/docs/${document.id}`);
    }
  }, [document.id]);

  const handleSaveChanges = async () => {
    onUpdate({ ...document, isPublic, permissions });
    toast({ title: 'Permissions updated', description: 'Your changes have been saved.' });
    setOpen(false);
  };

  const handleAddPermission = async (user: User, role: 'viewer' | 'editor') => {
    if (permissions.some(p => p.user.id === user.id)) {
        toast({variant: 'destructive', title: 'User already has access'});
        return;
    }
    
    setIsProcessing(true);
    const result = await checkPermissions({
        userId: currentUser.id,
        userRole: 'admin', // Mocking current user as admin for this action
        documentId: document.id,
        permissionType: 'edit',
        workspaceId: document.workspaceId,
    });
    setIsProcessing(false);

    if (result.accessGranted) {
        setPermissions(prev => [...prev, { user, role }]);
        toast({ title: 'AI Access Control', description: `Access granted: ${result.reason}` });
    } else {
        toast({ variant: 'destructive', title: 'AI Access Control Denied', description: result.reason });
    }
  }

  const handleRemovePermission = (userId: string) => {
    setPermissions(prev => prev.filter(p => p.user.id !== userId));
  }

  const handleRoleChange = (userId: string, role: 'viewer' | 'editor') => {
    setPermissions(prev => prev.map(p => p.user.id === userId ? { ...p, role } : p));
  }
  
  const availableUsers = useMemo(() => {
    return allUsers.filter(u => !u.isCurrentUser && !permissions.some(p => p.user.id === u.id));
  }, [allUsers, permissions]);

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle className="font-headline truncate">Share "{document.title}"</DialogTitle>
          <DialogDescription>
            Manage who has access to this document.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="flex items-center gap-4">
            <Select onValueChange={(userId) => {
                const user = availableUsers.find(u => u.id === userId);
                if (user) handleAddPermission(user, 'viewer');
            }}>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Add people by name..." />
                </SelectTrigger>
                <SelectContent>
                    {availableUsers.length > 0 ? availableUsers.map(u => (
                        <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>
                    )) : <p className="p-2 text-sm text-muted-foreground">All users have access.</p>}
                </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>People with access</Label>
            <ScrollArea className="h-48">
              <div className="space-y-2 pr-4">
              {permissions.map(({ user, role }) => (
                <div key={user.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm truncate">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.isCurrentUser ? 'Owner' : 'Member'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {user.isCurrentUser ? (
                        <span className="text-sm text-muted-foreground w-[120px] text-right pr-2">Owner</span>
                    ) : (
                        <Select value={role} onValueChange={(newRole: 'viewer' | 'editor') => handleRoleChange(user.id, newRole)}>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="editor">Can edit</SelectItem>
                            <SelectItem value="viewer">Can view</SelectItem>
                        </SelectContent>
                        </Select>
                    )}
                    {!user.isCurrentUser && (
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleRemovePermission(user.id)}>
                            <X className="h-4 w-4" />
                        </Button>
                    )}
                  </div>
                </div>
              ))}
              </div>
            </ScrollArea>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-4">
              <div className="bg-muted p-2 rounded-full">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <Label htmlFor="public-access" className="cursor-pointer">Public access</Label>
                <p className="text-sm text-muted-foreground">{isPublic ? 'Anyone with the link can view' : 'Only invited people have access'}</p>
              </div>
            </div>
            <Switch id="public-access" checked={isPublic} onCheckedChange={setIsPublic} />
          </div>

          {isPublic && (
            <div className="flex items-center space-x-2">
                <Input value={publicLink} readOnly />
                <Button variant="secondary" onClick={() => { navigator.clipboard.writeText(publicLink); toast({ title: 'Link copied!' }); }}>
                    <LinkIcon className="h-4 w-4" />
                </Button>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveChanges} disabled={isProcessing}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save and close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
