import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="landing-page">
      {/* Barre de navigation verre dépoli */}
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand landing-brand-link">
            <span className="brand-dot brand-dot-lg" />
            <div>
              <span className="brand-title">SYRA-SEC</span>
              <span className="brand-sub">Audit de robustesse IA</span>
            </div>
          </Link>

          <div className="navbar-actions">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary btn-inline btn-sm">
                Ouvrir le Dashboard
                <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm">
                  Connexion
                </Link>
                <Link to="/register" className="btn btn-primary btn-inline btn-sm">
                  Commencer
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* HERO centré, aéré et architectural */}
        <section className="landing-section hero-section">
          <div className="landing-container hero-centered">
            <div className="hero-badge-line anim-slide-up">
              <span className="status-pulse" />
              <span>Laboratoire CIFAR-10 · PyTorch &amp; Flask</span>
            </div>

            <h1 className="hero-title anim-slide-up anim-delay-1">
              Mesurez la résilience de vos modèles IA{' '}
              <span className="text-accent">avec précision.</span>
            </h1>

            <p className="hero-subtitle anim-slide-up anim-delay-2">
              SYRA-SEC réunit dans une interface fluide la prédiction par réseau convolutif,
              la simulation d’attaques FGSM et la comparaison directe avec un modèle renforcé
              par <em>Adversarial Training</em>.
            </p>

            <div className="hero-actions anim-slide-up anim-delay-3">
              {user ? (
                <Link to="/dashboard" className="btn btn-primary btn-inline">
                  Accéder au laboratoire
                  <ArrowRight size={18} />
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-inline">
                    Lancer un audit
                    <ArrowRight size={18} />
                  </Link>
                  <Link to="/login" className="btn btn-secondary btn-inline">
                    Se connecter
                  </Link>
                </>
              )}
            </div>

            <div className="hero-metrics-bar anim-slide-up anim-delay-4">
              <div className="hero-metric-item">
                <strong>10 classes</strong>
                <span>Dataset CIFAR-10</span>
              </div>
              <div className="metric-divider" />
              <div className="hero-metric-item">
                <strong>FGSM</strong>
                <span>Perturbation calibrée (ε)</span>
              </div>
              <div className="metric-divider" />
              <div className="hero-metric-item">
                <strong>Double modèle</strong>
                <span>Baseline vs Robuste</span>
              </div>
              <div className="metric-divider" />
              <div className="hero-metric-item">
                <strong>Traçabilité</strong>
                <span>JWT &amp; Historique SQLite</span>
              </div>
            </div>
          </div>
        </section>

        {/* GRILLE BENTO asymétrique */}
        <section className="landing-section landing-section-alt">
          <div className="landing-container">
            <div className="section-heading">
              <span className="hero-eyebrow">Architecture fonctionnelle</span>
              <h2>Quatre modules pensés pour la clarté</h2>
              <p className="muted">
                Chaque étape du cycle d’audit est isolée, mesurable et immédiatement compréhensible.
              </p>
            </div>

            <div className="bento-grid">
              {/* Carte 1 — Large */}
              <article className="bento-card bento-span-7">
                <div className="bento-top">
                  <span className="feature-num">01 · Inférence</span>
                  <h3>Prédiction instantanée sur CIFAR-10</h3>
                  <p className="muted">
                    Importez une image PNG ou JPG par glisser-déposer. Le serveur la normalise en
                    32×32 et retourne la classe prédite ainsi que sa probabilité exacte.
                  </p>
                </div>
                <div className="bento-preview">
                  <div className="mini-stat-row">
                    <span>Avion</span>
                    <div className="mini-bar"><span style={{ width: '94%' }} /></div>
                    <strong>94.2%</strong>
                  </div>
                  <div className="mini-stat-row muted-row">
                    <span>Oiseau</span>
                    <div className="mini-bar"><span style={{ width: '4%' }} /></div>
                    <span>3.8%</span>
                  </div>
                </div>
              </article>

              {/* Carte 2 — Compacte */}
              <article className="bento-card bento-span-5">
                <div className="bento-top">
                  <span className="feature-num">02 · Attaque</span>
                  <h3>Perturbation FGSM contrôlée</h3>
                  <p className="muted">
                    Visualisez côte à côte l’image source, la carte du bruit amplifiée (×10)
                    et l’image adversariale générée.
                  </p>
                </div>
                <div className="bento-formula">
                  <code>x_adv = clip(x + ε · sign(∇ₓJ))</code>
                </div>
              </article>

              {/* Carte 3 — Compacte */}
              <article className="bento-card bento-span-5">
                <div className="bento-top">
                  <span className="feature-num">03 · Défense</span>
                  <h3>Duel Baseline vs Robuste</h3>
                  <p className="muted">
                    Soumettez une image attaquée pour comparer la réaction du CNN standard face
                    au modèle ré-entraîné par <em>Adversarial Training</em>.
                  </p>
                </div>
                <div className="bento-pills">
                  <span className="badge badge-danger">Baseline : Erreur</span>
                  <span className="badge badge-info">Robuste : Résistant</span>
                </div>
              </article>

              {/* Carte 4 — Large */}
              <article className="bento-card bento-span-7">
                <div className="bento-top">
                  <span className="feature-num">04 · Traçabilité</span>
                  <h3>Historique personnel &amp; accès JWT</h3>
                  <p className="muted">
                    Toutes vos prédictions, attaques et défenses sont enregistrées dans SQLite
                    et consultables via un tableau filtrable lié à votre session.
                  </p>
                </div>
                <div className="bento-mini-table">
                  <div className="mini-table-row">
                    <span className="badge badge-danger">FGSM</span>
                    <span>cat.jpg</span>
                    <span className="muted">Chat → Chien</span>
                    <strong>87.4%</strong>
                  </div>
                  <div className="mini-table-row">
                    <span className="badge badge-info">Défense</span>
                    <span>cat_adv.png</span>
                    <span className="muted">Chien → Chat</span>
                    <strong>91.0%</strong>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Bandeau final contrasté Noir Carbone */}
        <section className="landing-section">
          <div className="landing-container">
            <div className="cta-banner">
              <div>
                <h2>Prêt à lancer votre propre audit ?</h2>
                <p className="muted">
                  Importez une image et observez l’effet d’une attaque FGSM en quelques secondes.
                </p>
              </div>
              <Link
                to={user ? '/dashboard' : '/register'}
                className="btn btn-primary btn-inline"
              >
                {user ? 'Ouvrir le Dashboard' : 'Accéder à la plateforme'}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container footer-inner">
          <div className="navbar-brand">
            <span className="brand-dot" />
            <strong>SYRA-SEC</strong>
          </div>
          <p className="muted">
            Master 2 Sécurité des Systèmes d’Information — École Supérieure Polytechnique de Dakar (UCAD)
          </p>
        </div>
      </footer>
    </div>
  );
}