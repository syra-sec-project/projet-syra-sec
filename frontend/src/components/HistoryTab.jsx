import { useCallback, useEffect, useState } from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import CustomSelect from './CustomSelect';

const ACTION_LABELS = {
  predict: { label: 'Prédiction', cls: 'badge-info' },
  attack: { label: 'Attaque FGSM', cls: 'badge-danger' },
  defend: { label: 'Défense', cls: 'badge-success' },
};

const LIMIT_OPTIONS = [
  { value: 5, label: '5 derniers' },
  { value: 10, label: '10 derniers' },
  { value: 20, label: '20 derniers' },
  { value: 30, label: '30 derniers' },
  { value: 50, label: '50 derniers' },
];

export default function HistoryTab({ refreshKey }) {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await axiosClient.get(`/api/history?limit=${limit}`);
      setItems(data.history || []);
    } catch (err) {
      setError(err.response?.data?.msg || 'Impossible de charger l’historique.');
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory, refreshKey]);

  const filterOptions = [
    { value: 'all', label: `Toutes (${items.length})` },
    { value: 'predict', label: 'Prédictions' },
    { value: 'attack', label: 'Attaques FGSM' },
    { value: 'defend', label: 'Défenses' },
  ];

  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.action_type === filter);

  const formatDate = (iso) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="panel">
      <div className="panel-header history-header">
        <div>
          <h2>Historique des expériences</h2>
          <p className="muted">Journal des analyses enregistrées sur votre compte.</p>
        </div>

        <div className="history-controls">
          <CustomSelect
            size="sm"
            options={filterOptions}
            value={filter}
            onChange={setFilter}
            ariaLabel="Filtrer par type d’action"
          />

          <CustomSelect
            size="sm"
            options={LIMIT_OPTIONS}
            value={limit}
            onChange={setLimit}
            ariaLabel="Nombre d’entrées affichées"
          />

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={fetchHistory}
            disabled={loading}
          >
            <RefreshCw size={15} className={loading ? 'spin' : ''} />
            Actualiser
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {!loading && filteredItems.length === 0 ? (
        <div className="empty-state">
          <p className="muted">Aucune expérience enregistrée pour le moment.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Action</th>
                <th>Image</th>
                <th>Avant</th>
                <th>Après</th>
                <th>Confiance</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((exp) => {
                const meta = ACTION_LABELS[exp.action_type] || {
                  label: exp.action_type,
                  cls: 'badge-info',
                };
                return (
                  <tr key={exp.id}>
                    <td className="muted">{formatDate(exp.created_at)}</td>
                    <td>
                      <span className={`badge ${meta.cls}`}>{meta.label}</span>
                    </td>
                    <td>{exp.image_name}</td>
                    <td style={{ textTransform: 'capitalize' }}>{exp.original_prediction || '—'}</td>
                    <td style={{ textTransform: 'capitalize', fontWeight: 600 }}>
                      {exp.final_prediction || '—'}
                    </td>
                    <td>
                      {typeof exp.confidence === 'number'
                        ? `${(exp.confidence * 100).toFixed(1)}%`
                        : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}