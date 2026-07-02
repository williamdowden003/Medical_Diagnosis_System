import { useState } from 'react';
import { TriangleAlert as AlertTriangle, CircleAlert as AlertCircle, Info, ChevronDown, ChevronUp, Heart, Clock, CircleCheck as CheckCircle } from 'lucide-react';
import {
  getSeverityColor,
  getSeverityLabel,
  getConfidenceLabel,
  getEmergencyConditions,
  type DiagnosisResult
} from '../utils/diagnosisEngine';

interface DiagnosisResultsProps {
  results: DiagnosisResult[];
  onNewDiagnosis: () => void;
}

export function DiagnosisResults({ results, onNewDiagnosis }: DiagnosisResultsProps) {
  const [expandedConditions, setExpandedConditions] = useState<Set<string>>(
    new Set(results.slice(0, 3).map(r => r.condition.id))
  );

  const emergencyResults = getEmergencyConditions(results);
  const otherResults = results.filter(r => !emergencyResults.includes(r));

  const toggleCondition = (id: string) => {
    const newExpanded = new Set(expandedConditions);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedConditions(newExpanded);
  };

  return (
    <div className="diagnosis-results">
      <div className="results-header">
        <h2>Diagnosis Results</h2>
        <p>Based on your selected symptoms, here are possible conditions:</p>
      </div>

      {emergencyResults.length > 0 && (
        <div className="emergency-alert">
          <div className="alert-icon">
            <AlertTriangle size={48} />
          </div>
          <div className="alert-content">
            <h3>Possible Emergency Condition Detected</h3>
            <p>
              Some of your symptoms may indicate a serious condition requiring immediate medical attention.
              Please call 911 or go to the nearest emergency room if you are experiencing severe symptoms.
            </p>
          </div>
        </div>
      )}

      <div className="disclaimer-banner">
        <Info size={20} />
        <p>
          <strong>Important Disclaimer:</strong> This tool provides educational information only and is not a substitute
          for professional medical advice. Always consult a qualified healthcare provider for diagnosis and treatment.
        </p>
      </div>

      {results.length === 0 ? (
        <div className="no-results">
          <p>No matching conditions found. Try selecting more symptoms or different symptoms.</p>
          <button onClick={onNewDiagnosis} className="primary-btn">
            Try Again
          </button>
        </div>
      ) : (
        <div className="conditions-list">
          {emergencyResults.map(result => (
            <ConditionCard
              key={result.condition.id}
              result={result}
              isExpanded={expandedConditions.has(result.condition.id)}
              onToggle={() => toggleCondition(result.condition.id)}
              isEmergency
            />
          ))}

          {otherResults.map(result => (
            <ConditionCard
              key={result.condition.id}
              result={result}
              isExpanded={expandedConditions.has(result.condition.id)}
              onToggle={() => toggleCondition(result.condition.id)}
            />
          ))}
        </div>
      )}

      <div className="results-actions">
        <button onClick={onNewDiagnosis} className="secondary-btn">
          Start New Diagnosis
        </button>
      </div>
    </div>
  );
}

interface ConditionCardProps {
  result: DiagnosisResult;
  isExpanded: boolean;
  onToggle: () => void;
  isEmergency?: boolean;
}

function ConditionCard({ result, isExpanded, onToggle, isEmergency }: ConditionCardProps) {
  const { condition, matchedSymptoms, matchScore, confidence } = result;
  const severityColor = getSeverityColor(condition.severity);

  return (
    <div className={`condition-card ${isEmergency ? 'emergency' : ''} severity-${condition.severity}`}>
      <button className="card-header" onClick={onToggle}>
        <div className="card-title-row">
          <div
            className="severity-indicator"
            style={{ backgroundColor: severityColor }}
          />
          <div className="card-title-content">
            <div className="card-title-top">
              <h3>{condition.name}</h3>
              <span className="category-tag">{condition.category}</span>
            </div>
            <div className="card-meta">
              <span className="severity-badge" style={{ color: severityColor }}>
                {getSeverityLabel(condition.severity)}
              </span>
              <span className="confidence-badge">
                {getConfidenceLabel(confidence)}
              </span>
              <span className="match-score">
                {Math.round(matchScore * 100)}% symptom match
              </span>
            </div>
          </div>
        </div>
        {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
      </button>

      {isExpanded && (
        <div className="card-body">
          <section className="card-section">
            <h4>
              <Info size={18} />
              Description
            </h4>
            <p>{condition.description}</p>
          </section>

          <section className="card-section">
            <h4>
              <CheckCircle size={18} />
              Matched Symptoms ({matchedSymptoms.length})
            </h4>
            <div className="matched-symptoms">
              {matchedSymptoms.map(symptom => (
                <span key={symptom} className="symptom-tag matched">
                  {symptom}
                </span>
              ))}
            </div>
          </section>

          <section className="card-section">
            <h4>
              <Heart size={18} />
              Recommendations
            </h4>
            <ul className="recommendations-list">
              {condition.recommendations.map((rec, idx) => (
                <li key={idx}>{rec}</li>
              ))}
            </ul>
          </section>

          <section className="card-section when-to-see-doctor">
            <h4>
              <AlertCircle size={18} />
              When to See a Doctor
            </h4>
            <p>{condition.whenToSeeDoctor}</p>
          </section>

          <section className="card-section">
            <h4>
              <Clock size={18} />
              Common Treatments
            </h4>
            <div className="treatments-list">
              {condition.commonTreatments.map((treatment, idx) => (
                <span key={idx} className="treatment-tag">
                  {treatment}
                </span>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
