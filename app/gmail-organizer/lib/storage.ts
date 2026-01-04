import { Rule } from '../types';

const RULES_STORAGE_KEY = 'gmail-organizer-rules';

/**
 * Load rules from localStorage
 */
export function loadRules(): Rule[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(RULES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading rules from localStorage:', error);
    return [];
  }
}

/**
 * Save rules to localStorage
 */
export function saveRules(rules: Rule[]): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(RULES_STORAGE_KEY, JSON.stringify(rules));
  } catch (error) {
    console.error('Error saving rules to localStorage:', error);
  }
}

/**
 * Add a new rule
 */
export function addRule(rule: Rule): Rule[] {
  const rules = loadRules();
  rules.push(rule);
  saveRules(rules);
  return rules;
}

/**
 * Update an existing rule
 */
export function updateRule(updatedRule: Rule): Rule[] {
  const rules = loadRules();
  const index = rules.findIndex(r => r.id === updatedRule.id);
  
  if (index !== -1) {
    rules[index] = updatedRule;
    saveRules(rules);
  }
  
  return rules;
}

/**
 * Delete a rule
 */
export function deleteRule(ruleId: string): Rule[] {
  const rules = loadRules();
  const filtered = rules.filter(r => r.id !== ruleId);
  saveRules(filtered);
  return filtered;
}

/**
 * Clear all rules
 */
export function clearAllRules(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(RULES_STORAGE_KEY);
}

