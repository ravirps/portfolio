"use client";

import { useState, useEffect } from 'react';
import { GmailLabel } from '../types';
import { fetchLabels, createLabel } from '../lib/api';
import { mockLabels } from '../lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Tag, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';

interface LabelsManagerProps {
  accessToken: string | undefined;
  useMockData: boolean;
  onLabelsUpdate: (labels: GmailLabel[]) => void;
}

export default function LabelsManager({ accessToken, useMockData, onLabelsUpdate }: LabelsManagerProps) {
  const [labels, setLabels] = useState<GmailLabel[]>([]);
  const [loading, setLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newLabelName, setNewLabelName] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadLabels();
  }, [accessToken, useMockData]);

  const loadLabels = async () => {
    if (useMockData) {
      setLabels(mockLabels);
      onLabelsUpdate(mockLabels);
      return;
    }

    if (!accessToken) return;

    setLoading(true);
    const result = await fetchLabels(accessToken);
    setLoading(false);

    if (result.success && result.data) {
      setLabels(result.data);
      onLabelsUpdate(result.data);
    } else {
      toast.error(result.error || 'Failed to fetch labels');
    }
  };

  const handleCreateLabel = async () => {
    if (!newLabelName.trim()) {
      toast.error('Please enter a label name');
      return;
    }

    if (useMockData) {
      const newLabel: GmailLabel = {
        id: `Label_${Date.now()}`,
        name: newLabelName,
        type: 'user',
      };
      const updatedLabels = [...labels, newLabel];
      setLabels(updatedLabels);
      onLabelsUpdate(updatedLabels);
      toast.success('Label created (mock mode)');
      setIsDialogOpen(false);
      setNewLabelName('');
      return;
    }

    if (!accessToken) return;

    setCreating(true);
    const result = await createLabel(accessToken, newLabelName);
    setCreating(false);

    if (result.success && result.data) {
      const updatedLabels = [...labels, result.data];
      setLabels(updatedLabels);
      onLabelsUpdate(updatedLabels);
      toast.success('Label created successfully');
      setIsDialogOpen(false);
      setNewLabelName('');
    } else {
      toast.error(result.error || 'Failed to create label');
    }
  };

  const systemLabels = labels.filter(l => l.type === 'system' || ['INBOX', 'SENT', 'DRAFT', 'TRASH', 'SPAM'].includes(l.id));
  const userLabels = labels.filter(l => !systemLabels.includes(l));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Tag className="w-5 h-5" />
              Gmail Labels
            </CardTitle>
            <CardDescription>
              View and create labels for organizing your emails
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={loadLabels}
              disabled={loading}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Label
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Label</DialogTitle>
                  <DialogDescription>
                    Add a custom label to organize your Gmail
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <Label htmlFor="labelName">Label Name</Label>
                  <Input
                    id="labelName"
                    placeholder="e.g., Important, Work, Personal"
                    value={newLabelName}
                    onChange={(e) => setNewLabelName(e.target.value)}
                    className="mt-1.5"
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateLabel()}
                  />
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateLabel} disabled={creating}>
                    {creating ? 'Creating...' : 'Create Label'}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4].map(i => (
              <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {userLabels.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
                  Your Labels
                </h4>
                <div className="flex flex-wrap gap-2">
                  {userLabels.map(label => (
                    <Badge key={label.id} variant="default" className="text-sm py-1">
                      {label.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            {systemLabels.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
                  System Labels
                </h4>
                <div className="flex flex-wrap gap-2">
                  {systemLabels.map(label => (
                    <Badge key={label.id} variant="outline" className="text-sm py-1">
                      {label.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            {labels.length === 0 && (
              <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                <Tag className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No labels found</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

