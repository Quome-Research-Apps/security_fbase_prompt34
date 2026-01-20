import { FilePlus2 } from 'lucide-react';

export function WelcomeScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center bg-card/50 rounded-xl border border-dashed">
      <FilePlus2 className="w-16 h-16 text-muted-foreground mb-4" />
      <h2 className="text-2xl font-headline text-foreground">Welcome to CollabDocs</h2>
      <p className="text-muted-foreground mt-2 max-w-sm">
        Select a document from the sidebar to start editing, or create a new one to begin your next masterpiece.
      </p>
    </div>
  );
}
