import { useState } from 'react';
import { ScanSearch, AlertCircle, CheckCircle2 } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import ImageUploader from './ImageUploader';

export default function PredictTab({ onExperimentComplete }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handlePredict = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const { data } = await axiosClient.post('/api/predict', formData);
      setResult(data);
      onExperimentComplete?.();
    } catch (err) {
      setError(err.response?.data?.msg || 'Erreur lors de la prédiction IA.');
    } finally {
      setLoading(false);
    }
  };

  const confidencePct = result ? (result.confidence * 100).toFixed(2) : 0;

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Prédiction IA (SimpleCNN Baseline)</h2>
        <p className="muted">
          Classification directe d’une image sur les 10 classes CIFAR-10 sans perturbation.
        </p>
      </div>

      <ImageUploader
        file={file}
        onFileSelect={(f) => {
          setFile(f);
          setResult(null);
          setError('');
        }}
      />

      <div className="panel-actions">
        <button
          type="button"
          className="btn btn-primary btn-inline"
          disabled={!file || loading}
          onClick={handlePredict}
        >
          <ScanSearch size={18} />
          {loading ? 'Analyse en cours...' : 'Lancer la prédiction'}
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="result-card">
          <div className="result-top">
            <span className="badge badge-success">
              <CheckCircle2 size={14} /> Expérience #{result.experiment_id}
            </span>
            <span className="muted">{result.image_name}</span>
          </div>

          <div className="prediction-main">
            <div>
              <span className="label-small">Classe prédite</span>
              <p className="prediction-class">{result.predicted_class}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="label-small">Confiance</span>
              <p className="prediction-score">{confidencePct}%</p>
            </div>
          </div>

          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${confidencePct}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}