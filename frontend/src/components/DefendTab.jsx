import { useState } from 'react';
import { ShieldCheck, AlertCircle, Info } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import ImageUploader from './ImageUploader';

export default function DefendTab({ onExperimentComplete }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notReadyMsg, setNotReadyMsg] = useState('');
  const [result, setResult] = useState(null);

  const handleDefend = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setNotReadyMsg('');
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const { data } = await axiosClient.post('/api/defend', formData);
      setResult(data);
      onExperimentComplete?.();
    } catch (err) {
      if (err.response?.status === 503) {
        setNotReadyMsg(
          err.response.data?.msg ||
            'Le modèle robuste (robust_cifar10.pt) n’est pas encore déployé sur le serveur.'
        );
      } else {
        setError(err.response?.data?.msg || 'Erreur lors de la vérification défendue.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Défense — Adversarial Training</h2>
        <p className="muted">
          Compare la prédiction du CNN standard avec celle du modèle ré-entraîné contre FGSM.
        </p>
      </div>

      <ImageUploader
        file={file}
        onFileSelect={(f) => {
          setFile(f);
          setResult(null);
          setError('');
          setNotReadyMsg('');
        }}
      />

      <div className="panel-actions">
        <button
          type="button"
          className="btn btn-success btn-inline"
          disabled={!file || loading}
          onClick={handleDefend}
        >
          <ShieldCheck size={18} />
          {loading ? 'Évaluation en cours...' : 'Tester le modèle défendu'}
        </button>
      </div>

      {notReadyMsg && (
        <div className="alert alert-warning">
          <Info size={18} style={{ flexShrink: 0 }} />
          <div>
            <strong>Modèle défendu en attente (HTTP 503)</strong>
            <p style={{ marginTop: 4 }}>{notReadyMsg}</p>
          </div>
        </div>
      )}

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
              <ShieldCheck size={14} /> Expérience #{result.experiment_id}
            </span>
            <span className="muted">{result.image_name}</span>
          </div>

          <div className="compare-grid">
            <div className="compare-box">
              <span className="label-small">Modèle Baseline</span>
              <p className="prediction-class">{result.baseline_prediction}</p>
              <span className="muted">
                Confiance : {(result.baseline_confidence * 100).toFixed(2)}%
              </span>
            </div>

            <div className="compare-box compare-box-accent">
              <span className="label-small">Modèle Défendu (Robuste)</span>
              <p className="prediction-class text-success">{result.defended_prediction}</p>
              <span className="muted">
                Confiance : {(result.confidence * 100).toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}