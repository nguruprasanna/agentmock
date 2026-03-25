import { useState } from 'react';
import { MantineProvider, ColorSchemeScript } from '@mantine/core';
import '@mantine/core/styles.css';
import { theme } from './theme';
import { AppLayout } from './components/layout/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { AgentDetailPage } from './pages/AgentDetailPage';
import { MyAgentsPage } from './pages/MyAgentsPage';
import { WorkflowPage } from './pages/WorkflowPage';
import { TokenUsagePage } from './pages/TokenUsagePage';
import { AdminPage } from './pages/AdminPage';
import { LoginPage } from './pages/LoginPage';
import { mockHiredAgents } from './data/mock';
import type { Agent } from './types';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState('/');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const hiredIds = new Set(mockHiredAgents.map((ha) => ha.agentId));

  if (!isLoggedIn) {
    return (
      <>
        <ColorSchemeScript defaultColorScheme="light" />
        <MantineProvider theme={theme} defaultColorScheme="light">
          <LoginPage onLogin={() => setIsLoggedIn(true)} />
        </MantineProvider>
      </>
    );
  }

  const handleViewAgent = (agent: Agent) => {
    setSelectedAgent(agent);
    setActivePage('/agent-detail');
  };

  const renderPage = () => {
    if (activePage === '/agent-detail' && selectedAgent) {
      return (
        <AgentDetailPage
          agent={selectedAgent}
          isHired={hiredIds.has(selectedAgent.id)}
          onBack={() => {
            setSelectedAgent(null);
            setActivePage('/marketplace');
          }}
        />
      );
    }

    switch (activePage) {
      case '/':
        return <DashboardPage />;
      case '/marketplace':
        return <MarketplacePage onViewAgent={handleViewAgent} />;
      case '/agents':
        return <MyAgentsPage onViewAgent={handleViewAgent} />;
      case '/workflows':
        return <WorkflowPage />;
      case '/tokens':
        return <TokenUsagePage />;
      case '/admin':
        return <AdminPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <>
      <ColorSchemeScript defaultColorScheme="light" />
      <MantineProvider theme={theme} defaultColorScheme="light">
        <AppLayout activePage={activePage} onNavigate={setActivePage}>
          {renderPage()}
        </AppLayout>
      </MantineProvider>
    </>
  );
}
