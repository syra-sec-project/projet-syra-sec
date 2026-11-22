import { useEffect, useState } from 'react';
import { Zap, AlertCircle, ArrowRight, ShieldAlert, ShieldCheck } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import ImageUploader from './ImageUploader';
import CustomSelect from './CustomSelect';

const CLASS_OPTIONS = [
  { value: '', label: 'Automatique (prédiction initiale)' },
  { value: 'avion', label: 'Avion' },
  { value: 'automobile', label: 'Automobile' },
  { value: 'oiseau', label: 'Oiseau' },
  { value: 'chat', label: 'Chat' },
  { value: 'cerf', label: 'Cerf' },
  { value: 'chien', label: 'Chien' },
  { value: 'grenouille', label: 'Grenouille' },
  { value: 'cheval', label: 'Cheval' },
  { value: 'bateau', label: 'Bateau' },
  { value: 'camion', label: 'Camion' },
];

export default function AttackTab({ onExperimentComplete }) {
  const [file, setFile] = useState(null);
  const [originalUrl, setOriginalUrl] = useState(null);
  const [epsilon, setEpsilon] = useState(0.1);
  const [trueLabel, setTrueLabel] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!file) {
      setOriginalUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleAttack = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('epsilon', String(epsilon));
      if (trueLabel) {
        formData.append('true_label', trueLabel);
      }

      const { data } = await axiosClient.post('/api/attack', formData);
      setResult(data);
      onExperimentComplete?.();
    } catch (err) {
      setError(err.response?.data?.msg || 'Erreur lors de l’exécution de l’attaque FGSM.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Attaque Adversariale — FGSM</h2>
        <p className="muted">
          Génère une perturbation calibrée par ε (Fast Gradient Sign Method) pour tenter de tromper le CNN.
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

      <div className="controls-grid">
        <div className="control-box">
          <div className="control-label">
            <span>Intensité de perturbation (ε)</span>
            <strong>{epsilon.toFixed(2)}</strong>
          </div>
          <input
            type="range"
            min="0.01"
            max="0.50"
            step="0.01"
            value={epsilon}
            onChange={(e) => setEpsilon(parseFloat(e.target.value))}
          />
          <div className="range-hints">
            <span>0.01 (discret)</span>
            <span>0.10 (standard)</span>
            <span>0.50 (fort)</span>
          </div>
        </div>

        <div className="control-box">
          <div className="control-label">
            <span>Vraie classe (optionnel)</span>
          </div>
          <CustomSelect
            options={CLASS_OPTIONS}
            value={trueLabel}
            onChange={setTrueLabel}
            ariaLabel="Choisir la vraie classe optionnelle"
          />
        </div>
      </div>

      <div className="panel-actions">
        <button
          type="button"
          className="btn btn-danger btn-inline"
          disabled={!file || loading}
          onClick={handleAttack}
        >
          <Zap size={18} />
          {loading ? 'Génération de l’attaque...' : 'Lancer l’attaque FGSM'}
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
            {result.attack_success ? (
              <span className="badge badge-danger">
                <ShieldAlert size={14} /> Modèle trompé (Attaque réussie)
              </span>
            ) : (
              <span className="badge badge-success">
                <ShieldCheck size={14} /> Modèle résistant (Classe inchangée)
              </span>
            )}
            <span className="muted">
              ε = {result.epsilon} · Confiance finale : {(result.confidence * 100).toFixed(2)}%
            </span>
          </div>

          <div className="transition-banner">
            <div>
              <span className="label-small">Avant attaque</span>
              <p className="prediction-class">{result.original_prediction}</p>
            </div>
            <ArrowRight size={24} className="muted" />
            <div>
              <span className="label-small">Après FGSM</span>
              <p className={`prediction-class ${result.attack_success ? 'text-danger' : 'text-success'}`}>
                {result.adversarial_prediction}
              </p>
            </div>
          </div>

          <div className="images-trio">
            <div className="img-card">
              <span className="label-small">1. Image originale</span>
              {originalUrl && <img src={originalUrl} alt="Originale" />}
            </div>

            <div className="img-card">
              <span className="label-small">2. Bruit FGSM (amplifié ×10)</span>
              <img
                src={`data:image/png;base64,${result.perturbation_image_base64}`}
                alt="Perturbation FGSM"
                className="pixelated"
              />
            </div>

            <div className="img-card">
              <span className="label-small">3. Image adversariale</span>
              <img
                src={`data:image/png;base64,${result.adversarial_image_base64}`}
                alt="Image adversariale"
                className="pixelated"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}