import { useEffect, useState } from 'react';
import { Clock, ChevronRight, Trash2 } from 'lucide-react';
import { getDiagnosisHistory, type DiagnosisHistoryItem } from '../lib/supabase';
import { getSeverityColor } from '../utils/diagnosisEngine';

interface DiagnosisHistoryProps {
  onSelectHistory: (symptoms: string[]) => void;
}

export function DiagnosisHistory({ onSelectHistory }: DiagnosisHistoryProps) {
  const [history, setHistory] = useState<DiagnosisHistoryItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const items = await getDiagnosisHistory();
    setHistory(items);
  };

  const clearHistory = () => {
    localStorage.removeItem('diagnosis_history');
    setHistory([]);
  };

  if (history.length === 0) return null;

  return (
    <div className="diagnosis-history">
      <button
        className="history-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Clock size={20} />
        <span>Recent Diagnoses ({history.length})</span>
        <ChevronRight
          size={20}
          className={isOpen ? 'rotated' : ''}
        />
      </button>

      {isOpen && (
        <div className="history-content">
          <div className="history-header">
            <p>View your recent diagnosis history:</p>
            <button onClick={clearHistory} className="clear-history-btn">
              <Trash2 size={16} />
              Clear
            </button>
          </div>
          <div className="history-list">
            {history.map((item) => (
              <button
                key={item.id}
                className="history-item"
                onClick={() => {
                  onSelectHistory(item.symptoms);
                  setIsOpen(false);
                }}
              >
                <div className="history-item-header">
                  <span className="history-date">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                  <span className="history-symptom-count">
                    {item.symptoms.length} symptoms
                  </span>
                </div>
                <div className="history-symptoms">
                  {item.symptoms.slice(0, 4).join(', ')}
                  {item.symptoms.length > 4 && '...'}
                </div>
                <div className="history-conditions">
                  {item.conditions.slice(0, 3).map((c, idx) => (
                    <span
                      key={idx}
                      className="history-condition-tag"
                      style={{ borderColor: getSeverityColor(c.severity as any) }}
                    >
                      {c.name}
                    </span>
                  ))}
                  {item.conditions.length > 3 && (
                    <span className="more-conditions">
                      +{item.conditions.length - 3} more
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
