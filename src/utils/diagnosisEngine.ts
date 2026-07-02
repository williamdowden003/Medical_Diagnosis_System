import { medicalConditions, type Condition } from '../data/medicalConditions';

export interface DiagnosisResult {
  condition: Condition;
  matchedSymptoms: string[];
  matchScore: number;
  confidence: 'high' | 'medium' | 'low';
}

export function diagnoseSymptoms(selectedSymptoms: string[]): DiagnosisResult[] {
  const results: DiagnosisResult[] = [];

  medicalConditions.forEach(condition => {
    const matchedSymptoms = condition.symptoms.filter(symptom =>
      selectedSymptoms.includes(symptom)
    );

    if (matchedSymptoms.length >= condition.requiredSymptoms) {
      const matchScore = matchedSymptoms.length / condition.symptoms.length;
      const requiredMet = matchedSymptoms.length / condition.requiredSymptoms;

      let confidence: 'high' | 'medium' | 'low';
      if (matchScore >= 0.6 && requiredMet >= 1.5) {
        confidence = 'high';
      } else if (matchScore >= 0.4 && requiredMet >= 1.2) {
        confidence = 'medium';
      } else {
        confidence = 'low';
      }

      results.push({
        condition,
        matchedSymptoms,
        matchScore,
        confidence
      });
    }
  });

  return results.sort((a, b) => {
    if (a.condition.severity !== b.condition.severity) {
      const severityOrder = { critical: 0, high: 1, moderate: 2, low: 3 };
      return severityOrder[a.condition.severity] - severityOrder[b.condition.severity];
    }
    return b.matchScore - a.matchScore;
  });
}

export function getEmergencyConditions(results: DiagnosisResult[]): DiagnosisResult[] {
  return results.filter(r =>
    r.condition.severity === 'critical' || r.condition.severity === 'high'
  );
}

export function getSeverityColor(severity: Condition['severity']): string {
  switch (severity) {
    case 'critical':
      return '#dc2626';
    case 'high':
      return '#ea580c';
    case 'moderate':
      return '#ca8a04';
    case 'low':
      return '#16a34a';
    default:
      return '#6b7280';
  }
}

export function getSeverityLabel(severity: Condition['severity']): string {
  switch (severity) {
    case 'critical':
      return 'EMERGENCY';
    case 'high':
      return 'Urgent';
    case 'moderate':
      return 'Moderate';
    case 'low':
      return 'Mild';
    default:
      return 'Unknown';
  }
}

export function getConfidenceLabel(confidence: DiagnosisResult['confidence']): string {
  switch (confidence) {
    case 'high':
      return 'High likelihood';
    case 'medium':
      return 'Moderate likelihood';
    case 'low':
      return 'Low likelihood';
    default:
      return 'Unknown';
  }
}
