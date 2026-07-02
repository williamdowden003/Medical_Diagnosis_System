import { useState, useMemo } from 'react';
import { Search, X, ChevronDown, ChevronUp } from 'lucide-react';
import { getAllSymptoms, SYMPTOM_CATEGORIES } from '../data/medicalConditions';

interface SymptomSelectorProps {
  selectedSymptoms: string[];
  onSymptomToggle: (symptom: string) => void;
  onClearAll: () => void;
}

export function SymptomSelector({ selectedSymptoms, onSymptomToggle, onClearAll }: SymptomSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['general', 'respiratory']));

  const allSymptoms = useMemo(() => getAllSymptoms(), []);

  const filteredSymptoms = useMemo(() => {
    if (!searchTerm.trim()) return allSymptoms;
    const term = searchTerm.toLowerCase();
    return allSymptoms.filter(symptom =>
      symptom.toLowerCase().includes(term)
    );
  }, [allSymptoms, searchTerm]);

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  const getCategorySymptoms = (category: string): string[] => {
    const categorySymptoms = SYMPTOM_CATEGORIES[category as keyof typeof SYMPTOM_CATEGORIES] || [];
    return categorySymptoms.filter(symptom => allSymptoms.includes(symptom));
  };

  const categories = Object.keys(SYMPTOM_CATEGORIES);

  return (
    <div className="symptom-selector">
      <div className="selector-header">
        <h2>Select Your Symptoms</h2>
        <div className="search-container">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search symptoms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="clear-search-btn"
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>
        {selectedSymptoms.length > 0 && (
          <div className="selected-count">
            <span className="count-badge">{selectedSymptoms.length}</span>
            <span>symptom{selectedSymptoms.length !== 1 ? 's' : ''} selected</span>
            <button onClick={onClearAll} className="clear-all-btn">
              Clear all
            </button>
          </div>
        )}
      </div>

      {searchTerm ? (
        <div className="symptoms-grid">
          {filteredSymptoms.length > 0 ? (
            filteredSymptoms.map(symptom => (
              <button
                key={symptom}
                onClick={() => onSymptomToggle(symptom)}
                className={`symptom-chip ${selectedSymptoms.includes(symptom) ? 'selected' : ''}`}
              >
                {symptom}
                {selectedSymptoms.includes(symptom) && (
                  <span className="check-mark">&#10003;</span>
                )}
              </button>
            ))
          ) : (
            <p className="no-results">No symptoms found matching "{searchTerm}"</p>
          )}
        </div>
      ) : (
        <div className="categories-container">
          {categories.map(category => {
            const categorySymptoms = getCategorySymptoms(category);
            if (categorySymptoms.length === 0) return null;

            const isExpanded = expandedCategories.has(category);
            const selectedInCategory = categorySymptoms.filter(s => selectedSymptoms.includes(s)).length;

            return (
              <div key={category} className="category-section">
                <button
                  className="category-header"
                  onClick={() => toggleCategory(category)}
                >
                  <div className="category-title">
                    <span className="category-name">{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                    {selectedInCategory > 0 && (
                      <span className="category-count">{selectedInCategory}</span>
                    )}
                  </div>
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {isExpanded && (
                  <div className="symptoms-grid">
                    {categorySymptoms.map(symptom => (
                      <button
                        key={symptom}
                        onClick={() => onSymptomToggle(symptom)}
                        className={`symptom-chip ${selectedSymptoms.includes(symptom) ? 'selected' : ''}`}
                      >
                        {symptom}
                        {selectedSymptoms.includes(symptom) && (
                          <span className="check-mark">&#10003;</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {selectedSymptoms.length > 0 && (
        <div className="selected-symptoms-bar">
          <div className="selected-symptoms-list">
            {selectedSymptoms.slice(0, 5).map(symptom => (
              <span key={symptom} className="selected-symptom-tag">
                {symptom}
                <button
                  onClick={() => onSymptomToggle(symptom)}
                  className="remove-symptom-btn"
                  aria-label={`Remove ${symptom}`}
                >
                  <X size={14} />
                </button>
              </span>
            ))}
            {selectedSymptoms.length > 5 && (
              <span className="more-count">+{selectedSymptoms.length - 5} more</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
