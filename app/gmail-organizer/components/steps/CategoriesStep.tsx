"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Sparkles, ArrowRight } from 'lucide-react';
import { Category } from '../../types';

interface CategoriesStepProps {
  categories: Category[];
  newCategory: { label: string; description: string };
  onNewCategoryChange: (category: { label: string; description: string }) => void;
  onAddCategory: () => void;
  onRemoveCategory: (id: string) => void;
  onContinue: () => void;
}

export function CategoriesStep({
  categories,
  newCategory,
  onNewCategoryChange,
  onAddCategory,
  onRemoveCategory,
  onContinue,
}: CategoriesStepProps) {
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
            <Label className="text-base">Your Categories ({categories.length})</Label>
            {categories.map(cat => (
              <div
                key={cat.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800"
              >
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 dark:text-white">{cat.label}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{cat.description}</div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveCategory(cat.id)}
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            ))}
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
      </CardContent>
    </Card>
  );
}


