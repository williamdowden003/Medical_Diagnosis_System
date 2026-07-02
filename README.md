# Symptom Diagnosis Tool

## Overview

This is a web-based application that analyzes patient symptoms and provides potential medical diagnoses. The application helps users identify possible medical conditions based on their reported symptoms, offering educational information about various illnesses, their severity levels, and recommendations for when to seek medical attention.

**Developer:** WILLIAM DOWDEN
**Institution:** Idaho State University — Pocatello, ID

## Features

### Comprehensive Symptom Analysis
- **35+ Medical Conditions**: Covers common illnesses across multiple categories including respiratory, cardiovascular, digestive, neurological, musculoskeletal, and mental health conditions
- **100+ Symptoms**: Extensive symptom database organized by body systems
- **Smart Matching Algorithm**: Pattern-matching diagnosis engine that matches symptoms to conditions with confidence scoring

### User-Friendly Interface
- **Intuitive Symptom Selection**: Easy-to-use interface with searchable symptom list
- **Categorized Symptoms**: Symptoms organized by body systems for quick navigation
- **Visual Feedback**: Clear visual indicators for symptom selection and matching

### Detailed Condition Information
- **Condition Description**: Clear explanations of each diagnosed condition
- **Severity Levels**: Color-coded severity indicators (Emergency, Urgent, Moderate, Mild)
- **Recommendations**: Actionable home-care and lifestyle recommendations
- **When to See Doctor**: Clear guidance on when professional medical attention is needed
- **Common Treatments**: Overview of typical treatment approaches

### Emergency Detection
- **Critical Condition Alerts**: Immediate warnings for potential emergency conditions
- **Emergency Contact Guidance**: Clear instructions for seeking emergency care

### Diagnosis History
- **Session Tracking**: Keeps record of previous diagnosis sessions
- **Quick Reload**: Easily reload symptoms from past analyses

## Technology Stack

### Frontend
- **React 18**: Modern UI component framework with concurrent rendering
- **TypeScript**: Type-safe JavaScript for robust code quality
- **Vite**: Next-generation frontend build tool for fast development
- **Lucide React**: Beautiful, consistent icon library

### Styling
- **CSS3**: Modern CSS with custom properties (variables)
- **Responsive Design**: Mobile-first approach supporting all screen sizes
- **CSS Animations**: Smooth transitions and micro-interactions

### Backend/Database
- **Supabase**: PostgreSQL database for diagnosis history storage (optional)
- **LocalStorage**: Client-side fallback for offline functionality

### Design Methodology
- **Component-Based Architecture**: Modular, reusable React components
- **Separation of Concerns**: Clear separation between data, logic, and presentation
- **Progressive Enhancement**: Works without database, enhanced with full backend
- **Accessibility-Focused**: Semantic HTML, ARIA attributes, keyboard navigation
- **8px Spacing System**: Consistent spacing throughout the interface
- **Color System**: Comprehensive palette with primary, secondary, and semantic colors

## Installation

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Setup Steps

1. **Extract the ZIP file** to your desired location

2. **Navigate to the project directory**:
   ```bash
   cd symptom-diagnosis-tool
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and navigate to `http://localhost:5173`

### Production Build

To create a production build:
```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
symptom-diagnosis-tool/
├── src/
│   ├── components/
│   │   ├── SymptomSelector.tsx    # Symptom selection UI
│   │   ├── DiagnosisResults.tsx   # Results display component
│   │   └── DiagnosisHistory.tsx   # History component
│   ├── data/
│   │   └── medicalConditions.ts   # Medical conditions database
│   ├── utils/
│   │   └── diagnosisEngine.ts    # Diagnosis logic
│   ├── lib/
│   │   └── supabase.ts            # Database integration
│   ├── App.tsx                    # Main application component
│   ├── App.css                    # Application styles
│   ├── index.css                  # Global styles
│   └── main.tsx                   # Application entry point
├── public/                        # Static assets
├── .env.example                   # Environment configuration template
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript configuration
└── vite.config.ts                 # Vite configuration
```

## How the Diagnosis Engine Works

1. **Symptom Selection**: User selects their symptoms from the comprehensive list
2. **Pattern Matching**: The engine compares selected symptoms against each condition's symptom profile
3. **Threshold Filtering**: Conditions are only considered if the minimum required symptoms are matched
4. **Confidence Scoring**: Each condition receives a confidence score based on:
   - Percentage of symptoms matched
   - Ratio of matched symptoms to required threshold
5. **Severity Sorting**: Results are sorted by severity (emergency conditions first)
6. **Result Display**: Conditions displayed with matched symptoms, recommendations, and guidance

## Medical Conditions Covered

### Respiratory
- Common Cold, Influenza (Flu), Acute Bronchitis, Pneumonia, Asthma, Allergic Rhinitis, Acute Sinusitis

### Digestive
- Gastroenteritis, GERD (Acid Reflux), Peptic Ulcer, IBS, Appendicitis, Gallstones

### Cardiovascular
- Hypertension, Angina, Myocardial Infarction (Heart Attack)

### Neurological
- Migraine, Tension Headache, Stroke

### Musculoskeletal
- Osteoarthritis, Rheumatoid Arthritis, Lower Back Pain

### Infectious Diseases
- Urinary Tract Infection, Strep Throat

### Endocrine/Metabolic
- Type 2 Diabetes, Hypothyroidism, Hyperthyroidism

### Mental Health
- Generalized Anxiety Disorder, Major Depressive Disorder, Insomnia

### Skin
- Atopic Dermatitis (Eczema), Contact Dermatitis

### Other
- Iron Deficiency Anemia, Dehydration, Pink Eye (Conjunctivitis)

## Important Disclaimer

**This application is for educational purposes only and is NOT intended to:**
- Replace professional medical advice, diagnosis, or treatment
- Provide definitive medical diagnoses
- Recommend specific treatments or medications
- Replace consultation with qualified healthcare providers

**Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.**

**If you are experiencing a medical emergency, call 911 or your local emergency services immediately.**

## Configuration

### Environment Variables

The application can be configured with the following environment variables:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

If Supabase is not configured, the application will use localStorage for persistence.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is developed for educational purposes as part of academic work at the University of Texas at Arlington.

## Credits

**Developer:** WILLIAM DOWDEN
**Institution:** Idaho State University — Pocatello, ID

## Acknowledgments

- Medical condition data compiled from publicly available medical resources
- Built with React and Vite
- Icons provided by Lucide React
- Styled with modern CSS

---

For academic inquiries, please contact the University of Texas at Arlington Department of Computer Science and Engineering.
