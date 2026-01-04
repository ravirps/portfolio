"use client";

import { useState, useEffect } from 'react';
import { Rule, GmailLabel } from '../types';
import { loadRules, saveRules } from '../lib/storage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Trash2, Edit, Filter } from 'lucide-react';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

interface RulesManagerProps {
  labels: GmailLabel[];
}

export default function RulesManager({ labels }: RulesManagerProps) {
  const [rules, setRules] = useState<Rule[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<Rule | null>(null);
  const [formData, setFormData] = useState({
    condition: 'sender' as Rule['condition'],
    value: '',
    labelId: '',
  });

  useEffect(() => {
    setRules(loadRules());
  }, []);

  const handleSaveRule = () => {
    if (!formData.value.trim() || !formData.labelId) {
      toast.error('Please fill in all fields');
      return;
    }

    const selectedLabel = labels.find(l => l.id === formData.labelId);
    
    if (editingRule) {
      const updatedRule: Rule = {
        ...editingRule,
        ...formData,
        labelName: selectedLabel?.name,
      };
      const updatedRules = rules.map(r => r.id === editingRule.id ? updatedRule : r);
      setRules(updatedRules);
      saveRules(updatedRules);
      toast.success('Rule updated successfully');
    } else {
      const newRule: Rule = {
        id: uuidv4(),
        ...formData,
        labelName: selectedLabel?.name,
      };
      const updatedRules = [...rules, newRule];
      setRules(updatedRules);
      saveRules(updatedRules);
      toast.success('Rule created successfully');
    }

    setIsDialogOpen(false);
    setEditingRule(null);
    setFormData({ condition: 'sender', value: '', labelId: '' });
  };

  const handleDeleteRule = (ruleId: string) => {
    const updatedRules = rules.filter(r => r.id !== ruleId);
    setRules(updatedRules);
    saveRules(updatedRules);
    toast.success('Rule deleted');
  };

  const handleEditRule = (rule: Rule) => {
    setEditingRule(rule);
    setFormData({
      condition: rule.condition,
      value: rule.value,
      labelId: rule.labelId,
    });
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingRule(null);
    setFormData({ condition: 'sender', value: '', labelId: '' });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Auto-Label Rules
            </CardTitle>
            <CardDescription>
              Create rules to automatically categorize your emails
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleCloseDialog()}>
                <Plus className="w-4 h-4 mr-2" />
                Add Rule
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingRule ? 'Edit Rule' : 'Create New Rule'}
                </DialogTitle>
                <DialogDescription>
                  Set conditions to automatically apply labels to matching emails
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="condition">Condition Type</Label>
                  <select
                    id="condition"
                    value={formData.condition}
                    onChange={(e) => setFormData({ ...formData, condition: e.target.value as Rule['condition'] })}
                    className="w-full mt-1.5 px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-md bg-white dark:bg-slate-950"
                  >
                    <option value="sender">From (Sender)</option>
                    <option value="subject">Subject Contains</option>
                    <option value="contains">Body Contains</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="value">Match Value</Label>
                  <Input
                    id="value"
                    placeholder={
                      formData.condition === 'sender'
                        ? 'e.g., newsletter@example.com'
                        : 'e.g., invoice'
                    }
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="labelId">Apply Label</Label>
                  <select
                    id="labelId"
                    value={formData.labelId}
                    onChange={(e) => setFormData({ ...formData, labelId: e.target.value })}
                    className="w-full mt-1.5 px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-md bg-white dark:bg-slate-950"
                  >
                    <option value="">Select a label</option>
                    {labels.filter(l => l.type !== 'system').map(label => (
                      <option key={label.id} value={label.id}>
                        {label.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={handleCloseDialog}>
                  Cancel
                </Button>
                <Button onClick={handleSaveRule}>
                  {editingRule ? 'Update' : 'Create'} Rule
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {rules.length === 0 ? (
          <div className="text-center py-8 text-slate-500 dark:text-slate-400">
            <Filter className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No rules created yet</p>
            <p className="text-sm">Create your first rule to start auto-organizing</p>
          </div>
        ) : (
          <div className="space-y-2">
            {rules.map(rule => (
              <div
                key={rule.id}
                className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline">
                      {rule.condition === 'sender' ? 'From' : rule.condition === 'subject' ? 'Subject' : 'Contains'}
                    </Badge>
                    <span className="text-sm font-medium">{rule.value}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Apply label:</span>
                    <Badge>{rule.labelName || rule.labelId}</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditRule(rule)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteRule(rule.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

