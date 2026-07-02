import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isConfigured = supabaseUrl && supabaseAnonKey &&
  !supabaseUrl.includes('placeholder') &&
  !supabaseAnonKey.includes('placeholder');

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export function getSupabase() {
  if (!isConfigured) {
    console.warn('Supabase is not configured. Using local storage for diagnosis history.');
    return null;
  }
  return supabase;
}

export async function saveDiagnosis(diagnosis: {
  symptoms: string[];
  conditions: Array<{
    name: string;
    severity: string;
    matchedSymptoms: string[];
    confidence: string;
  }>;
}) {
  const db = getSupabase();

  if (db) {
    const { data, error } = await db
      .from('diagnosis_history')
      .insert([{
        symptoms: diagnosis.symptoms,
        conditions: diagnosis.conditions,
        created_at: new Date().toISOString()
      }])
      .select();

    if (error) {
      console.error('Error saving diagnosis:', error);
      saveToLocalHistory(diagnosis);
      return null;
    }
    return data;
  } else {
    saveToLocalHistory(diagnosis);
    return diagnosis;
  }
}

export interface DiagnosisHistoryItem {
  id: string;
  symptoms: string[];
  conditions: Array<{
    name: string;
    severity: string;
    matchedSymptoms: string[];
    confidence: string;
  }>;
  created_at: string;
}

export async function getDiagnosisHistory(): Promise<DiagnosisHistoryItem[]> {
  const db = getSupabase();

  if (db) {
    const { data, error } = await db
      .from('diagnosis_history')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (error) {
      console.error('Error fetching diagnosis history:', error);
      return getLocalHistory();
    }
    return data || [];
  } else {
    return getLocalHistory();
  }
}

function saveToLocalHistory(diagnosis: any) {
  const history = getLocalHistory();
  const newItem: DiagnosisHistoryItem = {
    id: `local-${Date.now()}`,
    symptoms: diagnosis.symptoms,
    conditions: diagnosis.conditions,
    created_at: new Date().toISOString()
  };
  history.unshift(newItem);
  localStorage.setItem('diagnosis_history', JSON.stringify(history.slice(0, 20)));
}

function getLocalHistory(): DiagnosisHistoryItem[] {
  try {
    const stored = localStorage.getItem('diagnosis_history');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}
