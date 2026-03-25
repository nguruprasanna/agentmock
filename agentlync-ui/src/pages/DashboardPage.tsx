import {
  SimpleGrid, Title, Group, Text, Paper, Table, Stack, Badge, Box,
  Progress, RingProgress, ActionIcon, Tooltip, ScrollArea,
} from '@mantine/core';
import {
  IconRobot, IconShoppingCart, IconTopologyStarRing3, IconCoins,
  IconArrowRight, IconTrendingUp,
} from '@tabler/icons-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, BarChart, Bar,
} from 'recharts';
import { StatCard } from '../components/common/StatCard';
import { ExecutionStatusBadge } from '../components/common/ExecutionStatusBadge';
import { mockDashboardStats, mockWorkflows } from '../data/mock';

export function DashboardPage() {
  const stats = mockDashboardStats;

  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <Box>
          <Title order={2}>Dashboard</Title>
          <Text size="sm" c="dimmed">Welcome back, Sarah. Here's what's happening today.</Text>
        </Box>
        <Badge variant="light" color="brand" size="lg" leftSection={<IconTrendingUp size={14} />}>
          Live
        </Badge>
      </Group>

      {/* ── Stats Row ── */}
      <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }}>
        <StatCard
          title="Hired Agents"
          value={stats.hiredAgents}
          icon={IconRobot}
          color="brand"
          trend={{ value: 12, label: 'this month' }}
        />
        <StatCard
          title="Available Agents"
          value={stats.availableAgents}
          icon={IconShoppingCart}
          color="violet"
          subtitle="In marketplace"
        />
        <StatCard
          title="Active Workflows"
          value={stats.activeWorkflows}
          icon={IconTopologyStarRing3}
          color="teal"
          subtitle={`${mockWorkflows.length} total`}
        />
        <StatCard
          title="Token Balance"
          value={stats.tokenBalance}
          icon={IconCoins}
          color="orange"
          trend={{ value: -8, label: 'vs yesterday' }}
        />
      </SimpleGrid>

      {/* ── Charts Row ── */}
      <SimpleGrid cols={{ base: 1, md: 2 }}>
        <Paper p="lg" radius="md" shadow="sm" withBorder>
          <Group justify="space-between" mb="md">
            <Text fw={600}>Token Usage (7 days)</Text>
            <Badge variant="light" size="sm">
              {stats.tokensUsedToday.toLocaleString()} today
            </Badge>
          </Group>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={stats.usageTrend}>
              <defs>
                <linearGradient id="tokenGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00afff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00afff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v) => v.slice(5)} />
              <YAxis tick={{ fontSize: 11 }} />
              <RechartsTooltip />
              <Area type="monotone" dataKey="tokens" stroke="#00afff" fill="url(#tokenGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Paper>

        <Paper p="lg" radius="md" shadow="sm" withBorder>
          <Group justify="space-between" mb="md">
            <Text fw={600}>Top Agents by Executions</Text>
          </Group>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.topAgents} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={160} />
              <RechartsTooltip />
              <Bar dataKey="executions" fill="#9333ea" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </SimpleGrid>

      {/* ── Recent Executions ── */}
      <Paper p="lg" radius="md" shadow="sm" withBorder>
        <Group justify="space-between" mb="md">
          <Text fw={600}>Recent Executions</Text>
          <Tooltip label="View all">
            <ActionIcon variant="subtle"><IconArrowRight size={18} /></ActionIcon>
          </Tooltip>
        </Group>
        <ScrollArea>
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Agent</Table.Th>
                <Table.Th>Triggered By</Table.Th>
                <Table.Th>Mode</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Tokens</Table.Th>
                <Table.Th>Cost</Table.Th>
                <Table.Th>Started</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {stats.recentExecutions.map((exec) => (
                <Table.Tr key={exec.id}>
                  <Table.Td>
                    <Text size="sm" fw={500}>{exec.agentName}</Text>
                  </Table.Td>
                  <Table.Td><Text size="sm">{exec.triggeredBy}</Text></Table.Td>
                  <Table.Td>
                    <Badge variant="outline" size="xs" color="gray">{exec.mode}</Badge>
                  </Table.Td>
                  <Table.Td><ExecutionStatusBadge status={exec.status} /></Table.Td>
                  <Table.Td><Text size="sm">{exec.tokensUsed.toLocaleString()}</Text></Table.Td>
                  <Table.Td><Text size="sm">${exec.cost.toFixed(2)}</Text></Table.Td>
                  <Table.Td>
                    <Text size="xs" c="dimmed">
                      {new Date(exec.startedAt).toLocaleTimeString()}
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </ScrollArea>
      </Paper>

      {/* ── Active Workflows ── */}
      <Paper p="lg" radius="md" shadow="sm" withBorder>
        <Group justify="space-between" mb="md">
          <Text fw={600}>Active Workflows</Text>
          <Badge variant="light" color="green" size="sm">{mockWorkflows.filter(w => w.status === 'active').length} active</Badge>
        </Group>
        <SimpleGrid cols={{ base: 1, sm: 2 }}>
          {mockWorkflows.map((wf) => (
            <Paper key={wf.id} p="md" radius="md" withBorder>
              <Group justify="space-between" mb="xs">
                <Group gap="xs">
                  <IconTopologyStarRing3 size={18} color="var(--mantine-color-brand-5)" />
                  <Text size="sm" fw={600}>{wf.name}</Text>
                </Group>
                <Badge variant="light" color={wf.status === 'active' ? 'green' : 'gray'} size="xs">
                  {wf.status}
                </Badge>
              </Group>
              <Text size="xs" c="dimmed" mb="xs">{wf.description}</Text>
              <Group gap="xs">
                <Text size="xs" c="dimmed">{wf.nodes.length} nodes</Text>
                <Text size="xs" c="dimmed">·</Text>
                <Text size="xs" c="dimmed">
                  Last run: {wf.lastRunAt ? new Date(wf.lastRunAt).toLocaleDateString() : 'Never'}
                </Text>
              </Group>
            </Paper>
          ))}
        </SimpleGrid>
      </Paper>
    </Stack>
  );
}
