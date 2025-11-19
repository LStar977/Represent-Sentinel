import { Case, InsertCase } from '@shared/schema';

const API_BASE = '/api';

export const casesApi = {
  getAll: async (): Promise<Case[]> => {
    const response = await fetch(`${API_BASE}/cases`);
    if (!response.ok) throw new Error('Failed to fetch cases');
    return response.json();
  },

  getById: async (caseId: string): Promise<Case> => {
    const response = await fetch(`${API_BASE}/cases/${caseId}`);
    if (!response.ok) throw new Error('Failed to fetch case');
    return response.json();
  },

  create: async (caseData: InsertCase): Promise<Case> => {
    const response = await fetch(`${API_BASE}/cases`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(caseData),
    });
    if (!response.ok) throw new Error('Failed to create case');
    return response.json();
  },

  delete: async (caseId: string): Promise<void> => {
    const response = await fetch(`${API_BASE}/cases/${caseId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete case');
  },
};
