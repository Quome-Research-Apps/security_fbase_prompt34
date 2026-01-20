import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string): ImagePlaceholder => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Fallback for safety, though it shouldn't be hit with correct data.
        return { id: 'fallback', description: 'Fallback', imageUrl: 'https://picsum.photos/seed/fallback/40/40', imageHint: 'person' };
    }
    return image;
};

export const users = [
    { id: 'user-1', name: 'Sarah Lee', avatarUrl: findImage('user-1').imageUrl },
    { id: 'user-2', name: 'John Doe', avatarUrl: findImage('user-2').imageUrl },
    { id: 'user-3', name: 'Maria Garcia', avatarUrl: findImage('user-3').imageUrl },
    { id: 'user-4', name: 'Kenji Tanaka', avatarUrl: findImage('user-4').imageUrl },
    { id: 'user-5', name: 'You', avatarUrl: findImage('user-5').imageUrl, isCurrentUser: true },
];

export const currentUser = users.find(u => u.isCurrentUser)!;

export type User = (typeof users)[0];

export type Version = {
    id: string;
    timestamp: Date;
    content: string;
    author: User;
};

export type Permission = {
    user: User;
    role: 'viewer' | 'editor';
};

export type Document = {
    id: string;
    title: string;
    content: string;
    folderId: string | null;
    workspaceId: string;
    createdAt: Date;
    updatedAt: Date;
    versions: Version[];
    permissions: Permission[];
    isPublic: boolean;
};

export type Folder = {
    id: string;
    name: string;
    workspaceId: string;
    parentId: string | null;
};

export type Workspace = {
    id: string;
    name: string;
    type: 'personal' | 'team';
    owner: User;
};

export const workspaces: Workspace[] = [
    { id: 'ws-1', name: 'Personal Workspace', type: 'personal', owner: currentUser },
    { id: 'ws-2', name: 'Project Phoenix', type: 'team', owner: users[1] },
];

export const folders: Folder[] = [
    { id: 'folder-1', name: 'Meeting Notes', workspaceId: 'ws-2', parentId: null },
    { id: 'folder-2', name: 'Q3 Planning', workspaceId: 'ws-2', parentId: 'folder-1' },
    { id: 'folder-3', name: 'Vacation Plans', workspaceId: 'ws-1', parentId: null },
];

const initialContent1 = `# Project Phoenix Kick-off

**Date:** July 26, 2024
**Attendees:** Sarah, John, Maria

## Agenda
1.  Project Goals
2.  Timeline
3.  Team Roles

## Notes
- We need to finalize the design mockups by next week.
- John to set up the staging environment.
`;
const initialContent2 = `## Q3 2024 OKRs

### Objective 1: Launch New Feature
- Key Result 1: Achieve 10,000 new sign-ups.
- Key Result 2: Get featured in 3 major tech blogs.

### Objective 2: Improve User Retention
- Key Result 1: Increase DAU/MAU ratio by 15%.
- Key Result 2: Reduce churn rate by 5%.
`;

export const documents: Document[] = [
    {
        id: 'doc-1',
        title: 'Project Phoenix Kick-off',
        content: initialContent1,
        folderId: 'folder-1',
        workspaceId: 'ws-2',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
        permissions: [
            { user: currentUser, role: 'editor' },
            { user: users[1], role: 'editor' },
            { user: users[2], role: 'viewer' },
        ],
        isPublic: false,
        versions: [
            { id: 'v1-1', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), content: initialContent1, author: users[1] },
            { id: 'v1-2', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), content: initialContent1.replace('Timeline', 'Project Timeline'), author: currentUser },
        ],
    },
    {
        id: 'doc-2',
        title: 'Q3 2024 OKRs',
        content: initialContent2,
        folderId: 'folder-2',
        workspaceId: 'ws-2',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10),
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
        permissions: [
            { user: currentUser, role: 'viewer' },
            { user: users[1], role: 'editor' },
        ],
        isPublic: true,
        versions: [
            { id: 'v2-1', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), content: initialContent2, author: users[1] },
        ],
    },
    {
        id: 'doc-3',
        title: 'My Summer Vacation Plans',
        content: '# Summer Vacation Ideas\n\n- Visit the beach\n- Go hiking in the mountains\n- Explore a new city',
        folderId: 'folder-3',
        workspaceId: 'ws-1',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
        updatedAt: new Date(),
        permissions: [{ user: currentUser, role: 'editor' }],
        isPublic: false,
        versions: [
            { id: 'v3-1', timestamp: new Date(), content: '# Summer Vacation Ideas\n\n- Visit the beach\n- Go hiking in the mountains\n- Explore a new city', author: currentUser },
        ],
    }
];
