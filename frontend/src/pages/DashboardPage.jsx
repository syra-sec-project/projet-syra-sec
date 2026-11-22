import { useState } from 'react';
import { ScanSearch, Zap, ShieldCheck, History } from 'lucide-react';
import Navbar from '../components/Navbar';
import PredictTab from '../components/PredictTab';
import AttackTab from '../components/AttackTab';
import DefendTab from '../components/DefendTab';
import HistoryTab from '../components/HistoryTab';

const TABS = [
  {
    id: 'predict',
    label: 'Prédiction',
    desc: 'Classification d’image',
    icon: ScanSearch,
  },
  {
    id: 'attack',
    label: 'Attaque FGSM',
    desc: 'Simulation de perturbation',
    icon: Zap,
  },
  {
    id: 'defend',
    label: 'Défense',
    desc: 'Comparaison robuste',
    icon: ShieldCheck,
  },
  {
    id: 'history',
    label: 'Historique',
    desc: 'Journal des essais',
    icon: History,
  },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('predict');
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);

  const notifyHistory = () => setHistoryRefreshKey((k) => k + 1);

  return (
    <div className="dashboard-layout">
      <Navbar />

      <div className="dashboard-body">
        <aside className="sidebar" aria-label="Navigation des modules SYRA-SEC">
          <p className="sidebar-heading">Espace d’analyse</p>
          <nav className="sidebar-nav">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`sidebar-btn ${isActive ? 'sidebar-btn-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={19} className="sidebar-btn-svg" />
                  <span className="sidebar-btn-text">
                    <span className="sidebar-btn-title">{tab.label}</span>
                    <span className="sidebar-btn-desc">{tab.desc}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="dashboard-workspace">
          <div key={activeTab} className="tab-slide-stage">
            {activeTab === 'predict' && <PredictTab onExperimentComplete={notifyHistory} />}
            {activeTab === 'attack' && <AttackTab onExperimentComplete={notifyHistory} />}
            {activeTab === 'defend' && <DefendTab onExperimentComplete={notifyHistory} />}
            {activeTab === 'history' && <HistoryTab refreshKey={historyRefreshKey} />}
          </div>
        </main>
      </div>
    </div>
  );
}