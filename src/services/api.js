/**
 * API Service Layer for Phishing Detective.
 * 
 * In this hackathon frontend version, all methods resolve against local
 * heuristic logic and localStorage.
 * 
 * When backend endpoints (e.g. FastAPI / Express / Cloud Functions) are ready,
 * this file will be updated to make real fetch/axios network calls without
 * changing any UI component code.
 */

import { analyzeEmailContent } from '../utils/demoAnalyzer';
import {
  getStoredHistory,
  saveAnalysisToStorage,
  getAnalysisById as getStoredAnalysisById,
  deleteAnalysisFromStorage,
  clearStoredHistory,
  seedSampleHistory,
} from '../utils/storage';

/**
 * Analyzes an email payload with a simulated network delay
 * for realistic step-by-step progress presentation.
 */
export const analyzeEmail = async ({ sender, subject, body }) => {
  // Simulate standard network processing (500ms baseline before step updates)
  await new Promise((resolve) => setTimeout(resolve, 600));

  const result = analyzeEmailContent({ sender, subject, body });
  
  // Persist result to local history
  saveAnalysisToStorage(result);

  return result;
};

/**
 * Fetches the user's past email analyses.
 */
export const getHistory = async () => {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return getStoredHistory();
};

/**
 * Fetches a single analysis result by its unique identifier.
 */
export const getAnalysisById = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return getStoredAnalysisById(id);
};

/**
 * Deletes a single analysis record from history.
 */
export const deleteAnalysis = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return deleteAnalysisFromStorage(id);
};

/**
 * Clears all analysis records.
 */
export const clearHistory = async () => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return clearStoredHistory();
};

/**
 * Seeds initial demo sample analyses.
 */
export const seedHistory = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return seedSampleHistory();
};

