import { useState } from 'react';
import {
  SimpleGrid, Title, Group, Text, TextInput, Select, SegmentedControl,
  Stack, Box, Badge, Paper, Tabs, Chip,
} from '@mantine/core';
import { IconSearch, IconFilter, IconLayoutGrid, IconList } from '@tabler/icons-react';
import { AgentCard } from '../components/common/AgentCard';
import { mockAgents, mockHiredAgents } from '../data/mock';
import type { Agent, AgentCategory } from '../types';

const CATEGORIES: { value: AgentCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Categories' },
  { value: 'banking', label: '🏦 Banking' },
  { value: 'devops', label: '⚡ DevOps' },
  { value: 'ai-workflows', label: '🎯 AI Workflows' },
  { value: 'productivity', label: '📄 Productivity' },
];

interface MarketplacePageProps {
  onViewAgent: (agent: Agent) => void;
}

export function MarketplacePage({ onViewAgent }: MarketplacePageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [source, setSource] = useState<string | null>(null);
  const [view, setView] = useState('grid');

  const hiredIds = new Set(mockHiredAgents.map((ha) => ha.agentId));

  const filteredAgents = mockAgents.filter((agent) => {
    const matchSearch = agent.name.toLowerCase().includes(search.toLowerCase()) ||
      agent.description.toLowerCase().includes(search.toLowerCase()) ||
      agent.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchCategory = category === 'all' || agent.category === category;
    const matchSource = !source || agent.source === source;
    return matchSearch && matchCategory && matchSource;
  });

  return (
    <Stack gap="lg">
      <Box>
        <Title order={2}>Agent Marketplace</Title>
        <Text size="sm" c="dimmed">
          Discover and hire AI agents to solve real business problems
        </Text>
      </Box>

      {/* ── Featured Banner ── */}
      <Paper
        p="xl"
        radius="md"
        style={{
          background: 'linear-gradient(135deg, #1a5276 0%, #6c3483 50%, #d35400 100%)',
          color: 'white',
        }}
      >
        <Group justify="space-between" align="center">
          <Box>
            <Badge color="white" variant="outline" c="white" mb="xs">Featured</Badge>
            <Title order={3} c="white">T24 Migration Suite</Title>
            <Text size="sm" c="white" opacity={0.9} mt={4}>
              Complete set of agents for Temenos T24 analysis, migration, and modernization.
              Includes COB Analyzer, JBC Migrator, and Report Generator.
            </Text>
          </Box>
          <Text size="xl" fw={800} c="white" style={{ fontSize: 48, opacity: 0.3 }}>🏦</Text>
        </Group>
      </Paper>

      {/* ── Filters ── */}
      <Paper p="md" radius="md" shadow="xs" withBorder>
        <Group gap="md" wrap="wrap">
          <TextInput
            placeholder="Search agents, tags, capabilities..."
            leftSection={<IconSearch size={16} />}
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
            style={{ flex: 1, minWidth: 250 }}
          />
          <Select
            placeholder="Category"
            data={CATEGORIES}
            value={category}
            onChange={(v) => setCategory(v || 'all')}
            leftSection={<IconFilter size={16} />}
            clearable={false}
            w={200}
          />
          <Select
            placeholder="Source"
            data={[
              { value: 'svarm', label: 'Svarm' },
              { value: 'flowise', label: 'Flowise' },
              { value: 'embedded', label: 'Embedded' },
              { value: 'external-api', label: 'External API' },
            ]}
            value={source}
            onChange={setSource}
            clearable
            w={160}
          />
          <SegmentedControl
            value={view}
            onChange={setView}
            data={[
              { value: 'grid', label: <IconLayoutGrid size={16} /> },
              { value: 'list', label: <IconList size={16} /> },
            ]}
            size="sm"
          />
        </Group>
      </Paper>

      {/* ── Category Chips ── */}
      <Group gap="xs">
        <Chip.Group value={category} onChange={(v) => setCategory(v as string)}>
          {CATEGORIES.map((cat) => (
            <Chip key={cat.value} value={cat.value} variant="light" size="sm">
              {cat.label}
            </Chip>
          ))}
        </Chip.Group>
      </Group>

      {/* ── Results ── */}
      <Group justify="space-between">
        <Text size="sm" c="dimmed">{filteredAgents.length} agents found</Text>
        <Select
          placeholder="Sort by"
          data={[
            { value: 'popular', label: 'Most Popular' },
            { value: 'rating', label: 'Highest Rated' },
            { value: 'newest', label: 'Newest' },
            { value: 'name', label: 'Name A-Z' },
          ]}
          defaultValue="popular"
          size="xs"
          w={150}
        />
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3, xl: 4 }}>
        {filteredAgents.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            isHired={hiredIds.has(agent.id)}
            onView={onViewAgent}
            onHire={() => {}}
            onRun={() => {}}
          />
        ))}
      </SimpleGrid>

      {filteredAgents.length === 0 && (
        <Paper p="xl" ta="center" radius="md" withBorder>
          <Text size="xl" mb="sm">🔍</Text>
          <Text fw={600}>No agents found</Text>
          <Text size="sm" c="dimmed">Try adjusting your search or filters</Text>
        </Paper>
      )}
    </Stack>
  );
}
