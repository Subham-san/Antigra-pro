import { analyzeEmailContent } from './demoAnalyzer';
import { DEMO_EMAILS } from '../data/demoEmails';

const STORAGE_KEY = 'phishing_detective_history_v1';

export const getStoredHistory = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Return empty array by default
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn("Error accessing localStorage:", err);
    return [];
  }
};

export const saveAnalysisToStorage = (analysis) => {
  try {
    const current = getStoredHistory();
    // Filter out if already exists with same ID
    const updated = [analysis, ...current.filter(item => item.id !== analysis.id)];
    // Cap at most recent 30 items
    const limited = updated.slice(0, 30);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limited));
    return true;
  } catch (err) {
    console.warn("Failed to save analysis to localStorage:", err);
    return false;
  }
};

export const getAnalysisById = (id) => {
  try {
    const current = getStoredHistory();
    return current.find(item => item.id === id) || null;
  } catch {
    return null;
  }
};

export const deleteAnalysisFromStorage = (id) => {
  try {
    const current = getStoredHistory();
    const filtered = current.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return filtered;
  } catch (err) {
    console.warn("Failed to delete analysis:", err);
    return [];
  }
};

export const clearStoredHistory = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (err) {
    console.warn("Failed to clear localStorage:", err);
    return false;
  }
};

export const seedSampleHistory = () => {
  try {
    const seeded = DEMO_EMAILS.map((demoEmail, index) => {
      const result = analyzeEmailContent(demoEmail);
      // Give realistic staggered timestamps
      const date = new Date(Date.now() - (index * 3600 * 1000 * 24));
      return {
        ...result,
        id: `sample-${demoEmail.id}`,
        timestamp: date.toISOString(),
        formattedDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      };
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  } catch (err) {
    console.warn("Failed to seed sample history:", err);
    return [];
  }
};

