import { useState, useCallback } from 'react';
import { Stethoscope, Heart, Shield, TriangleAlert as AlertTriangle, Activity } from 'lucide-react';
import { SymptomSelector } from './components/SymptomSelector';
import { DiagnosisResults } from './components/DiagnosisResults';
import { DiagnosisHistory } from './components/DiagnosisHistory';
import { diagnoseSymptoms, type DiagnosisResult } from './utils/diagnosisEngine';
import { saveDiagnosis } from './lib/supabase';
import './App.css';

type AppView = 'input' | 'results';

function App() {
  const [view, setView] = useState<AppView>('input');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [diagnosisResults, setDiagnosisResults] = useState<DiagnosisResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSymptomToggle = useCallback((symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedSymptoms([]);
  }, []);

  const handleDiagnose = async () => {
    if (selectedSymptoms.length < 2) return;

    setIsAnalyzing(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    const results = diagnoseSymptoms(selectedSymptoms);
    setDiagnosisResults(results);

    if (results.length > 0) {
      await saveDiagnosis({
        symptoms: selectedSymptoms,
        conditions: results.map(r => ({
          name: r.condition.name,
          severity: r.condition.severity,
          matchedSymptoms: r.matchedSymptoms,
          confidence: r.confidence
        }))
      });
    }

    setIsAnalyzing(false);
    setView('results');
  };

  const handleNewDiagnosis = () => {
    setSelectedSymptoms([]);
    setDiagnosisResults([]);
    setView('input');
  };

  const handleSelectFromHistory = (symptoms: string[]) => {
    setSelectedSymptoms(symptoms);
    setView('input');
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">
              <Stethoscope size={32} />
            </div>
            <div className="logo-text">
              <h1>Symptom Diagnosis Tool</h1>
              <p>Medical Condition Analysis</p>
            </div>
          </div>
          <div className="header-badge">
            <Shield size={16} />
            <span>Educational Use Only</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        {view === 'input' ? (
          <div className="input-view">
            <section className="welcome-section">
              <div className="welcome-content">
                <h2>Symptom-Based Diagnosis Tool</h2>
                <p>
                  Select your symptoms from the comprehensive list below and the system will analyze
                  potential medical conditions. This tool helps identify possible diagnoses based on
                  symptom patterns covering common illnesses and conditions.
                </p>
              </div>
              <div className="feature-cards">
                <div className="feature-card">
                  <Activity size={24} />
                  <h3>Comprehensive Analysis</h3>
                  <p>Analyzes 35+ common medical conditions</p>
                </div>
                <div className="feature-card">
                  <Heart size={24} />
                  <h3>Personalized Results</h3>
                  <p>Matches your specific symptom combinations</p>
                </div>
                <div className="feature-card">
                  <AlertTriangle size={24} />
                  <h3>Emergency Detection</h3>
                  <p>Alerts for urgent medical conditions</p>
                </div>
              </div>
            </section>

            <DiagnosisHistory onSelectHistory={handleSelectFromHistory} />

            <section className="symptom-section">
              <SymptomSelector
                selectedSymptoms={selectedSymptoms}
                onSymptomToggle={handleSymptomToggle}
                onClearAll={handleClearAll}
              />
            </section>

            <section className="action-section">
              <button
                onClick={handleDiagnose}
                disabled={selectedSymptoms.length < 2 || isAnalyzing}
                className={`diagnose-btn ${isAnalyzing ? 'loading' : ''}`}
              >
                {isAnalyzing ? (
                  <>
                    <span className="spinner"></span>
                    Analyzing Symptoms...
                  </>
                ) : (
                  <>
                    <Stethoscope size={20} />
                    Analyze Symptoms
                    {selectedSymptoms.length >= 2 && ` (${selectedSymptoms.length} selected)`}
                  </>
                )}
              </button>
              {selectedSymptoms.length > 0 && selectedSymptoms.length < 2 && (
                <p className="min-symptoms-hint">
                  Select at least 2 symptoms to perform diagnosis
                </p>
              )}
            </section>
          </div>
        ) : (
          <DiagnosisResults
            results={diagnosisResults}
            onNewDiagnosis={handleNewDiagnosis}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-warning">
            <AlertTriangle size={20} />
            <p>
              <strong>Medical Disclaimer:</strong> This tool is for educational purposes only and is not intended
              to replace professional medical advice, diagnosis, or treatment. Always seek the advice of your
              physician or other qualified health provider with any questions you may have regarding a medical
              condition. Never disregard professional medical advice or delay in seeking it because of something
              you have read on this application.
            </p>
          </div>
          <div className="footer-info">
            <p className="developer-info">
              Developed by <strong>Cynthia Adebayo</strong><br />
              University of Texas at Arlington
            </p>
            <p className="copyright">
              &copy; {new Date().getFullYear()} Symptom Diagnosis Tool. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
