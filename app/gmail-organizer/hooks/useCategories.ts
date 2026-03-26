import { useState } from 'react';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { Category } from '../types';
import { DEFAULT_CATEGORIES, getNextColor } from '../constants';

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [newCategory, setNewCategory] = useState({ label: '', description: '' });

  const handleAddCategory = () => {
    if (!newCategory.label.trim()) {
      toast.error('Please enter a category label');
      return;
    }

    const usedColors = categories.map(c => c.color);
    const color = getNextColor(usedColors);
    
    setCategories([...categories, { id: uuidv4(), color, ...newCategory }]);
    setNewCategory({ label: '', description: '' });
    toast.success('Category added!');
  };

  const handleRemoveCategory = (id: string) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  const handleClearAll = () => {
    setCategories([]);
  };

  const resetCategories = () => {
    setCategories(DEFAULT_CATEGORIES);
  };

  return {
    categories,
    newCategory,
    setNewCategory,
    handleAddCategory,
    handleRemoveCategory,
    handleClearAll,
    resetCategories,
  };
}


