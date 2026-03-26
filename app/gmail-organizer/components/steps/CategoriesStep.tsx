"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogTitle, DialogDescription, DialogFooter, DialogClose,
} from '@/components/ui/dialog';
import { Plus, Trash2, Sparkles, ArrowRight, XCircle, Loader2 } from 'lucide-react';
import { Category } from '../../types';
import { getColorScheme } from '../../constants';

interface CategoriesStepProps {
  categories: Category[];
  newCategory: { label: string; description: string };
  onNewCategoryChange: (category: { label: string; description: string }) => void;
  onAddCategory: () => void;
  onRemoveCategory: (id: string) => void;
  onClearAll: () => void;
  onDeleteAllLabels?: () => Promise<void>;
  onContinue: () => void;
}

export function CategoriesStep({
  categories,
  newCategory,
  onNewCategoryChange,
  onAddCategory,
  onRemoveCategory,
  onClearAll,
  onDeleteAllLabels,
  onContinue,
}: CategoriesStepProps) {
  const [deletingAll, setDeletingAll] = useState(false);
  return (
    <Card className="border-2 shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Badge className="bg-blue-500">Step 1 of 2</Badge>
        </div>
        <CardTitle className="text-2xl">Define Your Categories</CardTitle>
        <CardDescription>
          Default categories are provided below. You can add more categories, remove existing ones, or customize them to organize your emails.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add Category Form */}
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="label">Category Label</Label>
              <Input
                id="label"
                placeholder="e.g., Work, Personal, Newsletters"
                value={newCategory.label}
                onChange={(e) => onNewCategoryChange({ ...newCategory, label: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && onAddCategory()}
              />
            </div>
            <div>
              <Label htmlFor="description">Description (keywords)</Label>
              <Input
                id="description"
                placeholder="e.g., meetings, reports, deadlines"
                value={newCategory.description}
                onChange={(e) => onNewCategoryChange({ ...newCategory, description: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && onAddCategory()}
              />
            </div>
          </div>
          <Button onClick={onAddCategory} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Category
          </Button>
        </div>

        {/* Categories List */}
        {categories.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-base">Your Categories ({categories.length})</Label>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30">
                    <XCircle className="w-4 h-4 mr-1.5" />
                    Clear All
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Clear all categories?</DialogTitle>
                    <DialogDescription>
                      This will remove all {categories.length} categories from the list. You can re-add them or restore defaults later.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button variant="destructive" onClick={onClearAll}>
                        Clear All
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            {categories.map(cat => {
              const scheme = getColorScheme(cat.color);
              return (
                <div
                  key={cat.id}
                  className={`flex items-center justify-between p-4 rounded-lg border ${scheme.cardBg} ${scheme.cardBorder}`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${scheme.dot}`} />
                    <div className="min-w-0">
                      <div className={`font-semibold ${scheme.tagText}`}>{cat.label}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 truncate">{cat.description}</div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemoveCategory(cat.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              );
            })}
          </div>
        )}

        {categories.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>All categories removed. Add at least one category above to continue!</p>
          </div>
        )}

        <Button
          onClick={onContinue}
          disabled={categories.length === 0}
          className="w-full"
          size="lg"
        >
          Continue to Date Selection
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>

        {/* Delete All Labels from Gmail */}
        {onDeleteAllLabels && (
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="w-full text-red-500 border-red-200 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600"
                disabled={deletingAll}
              >
                {deletingAll
                  ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Deleting labels...</>
                  : <><Trash2 className="w-4 h-4 mr-2" />Delete All Labels from Gmail</>
                }
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete all labels from Gmail?</DialogTitle>
                <DialogDescription>
                  This will permanently delete <strong>every user-created label</strong> from your Gmail account. System labels (Inbox, Sent, Drafts, etc.) will not be affected.
                  <span className="block mt-2">
                    Emails won&apos;t be deleted, but they will lose all custom labels.
                  </span>
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button
                    variant="destructive"
                    onClick={async () => {
                      setDeletingAll(true);
                      try {
                        await onDeleteAllLabels();
                      } finally {
                        setDeletingAll(false);
                      }
                    }}
                  >
                    Delete All Labels
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </CardContent>
    </Card>
  );
}


