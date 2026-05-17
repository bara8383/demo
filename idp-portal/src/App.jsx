import CatalogSummary from './components/CatalogSummary';
import ServiceGrid from './components/ServiceGrid';
import WorkflowPanel from './components/WorkflowPanel';

const services = [
  { name: 'payments-api', owner: 'fintech-team', tier: 'Tier 1', health: 'healthy' },
  { name: 'user-profile-web', owner: 'frontend-core', tier: 'Tier 2', health: 'warning' },
  { name: 'catalog-sync-job', owner: 'platform-eng', tier: 'Tier 3', health: 'healthy' },
  { name: 'order-fulfillment', owner: 'commerce-squad', tier: 'Tier 1', health: 'critical' },
];

const workflows = [
  { name: 'Create New Service', description: 'Scaffolder テンプレートで標準構成のサービスを作成' },
  { name: 'Request Cloud Sandbox', description: '開発用のクラウド環境をセルフサービスで払い出し' },
  { name: 'Register Existing Component', description: 'catalog-info.yaml を使って既存資産を登録' },
];

export default function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>IDP Portal</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">Software Catalog</a>
          <a href="#">Scaffolder</a>
          <a href="#">TechDocs</a>
          <a href="#">CI/CD</a>
        </nav>
      </aside>
      <main className="main">
        <header className="topbar">
          <div>
            <h2>Developer Home</h2>
            <p>Backstage 風の internal developer platform UI モック</p>
          </div>
          <button>+ New Component</button>
        </header>

        <CatalogSummary total={124} healthy={102} warnings={14} critical={8} />

        <section className="panel">
          <h3>Service Catalog</h3>
          <ServiceGrid services={services} />
        </section>

        <section className="panel">
          <h3>Platform Workflows</h3>
          <WorkflowPanel workflows={workflows} />
        </section>
      </main>
    </div>
  );
}
