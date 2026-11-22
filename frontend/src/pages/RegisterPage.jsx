import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const cleanUsername = username.trim();
    if (!cleanUsername) {
      setError('Le nom d’utilisateur est requis.');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setSubmitting(true);
    try {
      await register(cleanUsername, password);
      navigate('/login', {
        replace: true,
        state: { message: 'Compte créé avec succès. Vous pouvez maintenant vous connecter.' },
      });
    } catch (err) {
      setError(
        err.response?.data?.msg ||
          'Erreur lors de l’inscription. Vérifie que le backend Flask est démarré.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-centered-container">
        <Link to="/" className="auth-back-link">
          <ArrowLeft size={16} />
          Retour à l’accueil
        </Link>

        <div className="auth-card">
          <div className="auth-header">
            <span className="brand-wordmark">
              <span className="brand-dot" />
              SYRA-SEC
            </span>
            <h1>Créer un compte</h1>
            <p className="muted">Configurez votre accès personnel en quelques secondes.</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <label className="field">
              <span>Nom d’utilisateur</span>
              <input
                type="text"
                className="text-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ex: analyste1"
                autoComplete="username"
                required
              />
            </label>

            <label className="field">
              <span>Mot de passe (min. 6 caractères)</span>
              <input
                type="password"
                className="text-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choisissez un mot de passe"
                autoComplete="new-password"
                required
              />
            </label>

            <label className="field">
              <span>Confirmer le mot de passe</span>
              <input
                type="password"
                className="text-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirmez votre mot de passe"
                autoComplete="new-password"
                required
              />
            </label>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Création en cours...' : 'Créer mon compte'}
            </button>
          </form>

          <p className="auth-footer">
            Déjà inscrit ? <Link to="/login">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
}