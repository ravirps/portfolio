"use client";

import { useState } from 'react';
import { GmailLabel, GmailMessage } from '../types';
import { fetchMessages, applyLabelToMessages } from '../lib/api';
import { mockMessages } from '../lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Search, Tag, CheckSquare } from 'lucide-react';
import { toast } from 'react-toastify';

interface ManualLabelerProps {
  accessToken: string | undefined;
  labels: GmailLabel[];
  useMockData: boolean;
}

export default function ManualLabeler({ accessToken, labels, useMockData }: ManualLabelerProps) {
  const [searchQuery, setSearchQuery] = useState('in:inbox');
  const [messages, setMessages] = useState<GmailMessage[]>([]);
  const [selectedMessages, setSelectedMessages] = useState<Set<string>>(new Set());
  const [selectedLabel, setSelectedLabel] = useState('');
  const [loading, setLoading] = useState(false);
  const [applying, setApplying] = useState(false);

  const handleSearch = async () => {
    if (useMockData) {
      setMessages(mockMessages);
      toast.success('Loaded mock messages');
      return;
    }

    if (!accessToken) {
      toast.error('Not authenticated');
      return;
    }

    setLoading(true);
    const result = await fetchMessages(accessToken, searchQuery);
    setLoading(false);

    if (result.success && result.data) {
      setMessages(result.data);
      setSelectedMessages(new Set());
      toast.success(`Found ${result.data.length} messages`);
    } else {
      toast.error(result.error || 'Failed to fetch messages');
    }
  };

  const toggleMessage = (messageId: string) => {
    const newSelected = new Set(selectedMessages);
    if (newSelected.has(messageId)) {
      newSelected.delete(messageId);
    } else {
      newSelected.add(messageId);
    }
    setSelectedMessages(newSelected);
  };

  const toggleAll = () => {
    if (selectedMessages.size === messages.length) {
      setSelectedMessages(new Set());
    } else {
      setSelectedMessages(new Set(messages.map(m => m.id)));
    }
  };

  const handleApplyLabel = async () => {
    if (selectedMessages.size === 0) {
      toast.error('Please select at least one message');
      return;
    }

    if (!selectedLabel) {
      toast.error('Please select a label');
      return;
    }

    if (useMockData) {
      toast.success(`Applied label to ${selectedMessages.size} message(s) (mock mode)`);
      setSelectedMessages(new Set());
      return;
    }

    if (!accessToken) return;

    setApplying(true);
    const result = await applyLabelToMessages(
      accessToken,
      Array.from(selectedMessages),
      [selectedLabel]
    );
    setApplying(false);

    if (result.success) {
      toast.success(`Label applied to ${selectedMessages.size} message(s)`);
      setSelectedMessages(new Set());
    } else {
      toast.error(result.error || 'Failed to apply label');
    }
  };

  const userLabels = labels.filter(l => l.type !== 'system');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckSquare className="w-5 h-5" />
          Manual Labeling
        </CardTitle>
        <CardDescription>
          Search for emails and manually apply labels
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1">
            <Label htmlFor="searchQuery" className="sr-only">Search Query</Label>
            <Input
              id="searchQuery"
              placeholder="e.g. in:inbox — newest in inbox first; add filters as needed"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <Button onClick={handleSearch} disabled={loading}>
            <Search className="w-4 h-4 mr-2" />
            {loading ? 'Searching...' : 'Search'}
          </Button>
        </div>

        {messages.length > 0 && (
          <>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <Label htmlFor="applyLabel">Apply Label</Label>
                <select
                  id="applyLabel"
                  value={selectedLabel}
                  onChange={(e) => setSelectedLabel(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-md bg-white dark:bg-slate-950"
                >
                  <option value="">Select a label</option>
                  {userLabels.map(label => (
                    <option key={label.id} value={label.id}>
                      {label.name}
                    </option>
                  ))}
                </select>
              </div>
              <Button
                onClick={handleApplyLabel}
                disabled={selectedMessages.size === 0 || !selectedLabel || applying}
                className="mt-6"
              >
                <Tag className="w-4 h-4 mr-2" />
                Apply to {selectedMessages.size} Selected
              </Button>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedMessages.size === messages.length}
                        onCheckedChange={toggleAll}
                      />
                    </TableHead>
                    <TableHead>From</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead className="hidden md:table-cell">Preview</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-4 w-4" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-48" /></TableCell>
                        <TableCell className="hidden md:table-cell">
                          <Skeleton className="h-4 w-64" />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    messages.map(message => (
                      <TableRow key={message.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedMessages.has(message.id)}
                            onCheckedChange={() => toggleMessage(message.id)}
                          />
                        </TableCell>
                        <TableCell className="font-medium text-sm">
                          {message.from}
                        </TableCell>
                        <TableCell className="text-sm">
                          {message.subject}
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-xs text-slate-500 dark:text-slate-400">
                          {message.snippet.substring(0, 80)}...
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Showing {messages.length} message(s)
            </p>
          </>
        )}

        {!loading && messages.length === 0 && (
          <div className="text-center py-8 text-slate-500 dark:text-slate-400">
            <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No messages loaded</p>
            <p className="text-sm">Enter a search query and click Search</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

