import { useState } from 'react';
import {
  Title, Group, Text, Paper, Stack, Badge, Button, Box, SimpleGrid,
  Table, Progress, RingProgress, SegmentedControl, Divider, ThemeIcon,
  Card,
} from '@mantine/core';
import {
  IconCoins, IconTrendingUp, IconAlertTriangle, IconCreditCard,
  IconChartBar, IconCheck, IconStar,
} from '@tabler/icons-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { StatCard } from '../components/common/StatCard';
import { mockDashboardStats, mockTokenPackages, mockHiredAgents } from '../data/mock';

const COLORS = ['#00afff', '#9333ea', '#f59e0b', '#10b981'];

export function TokenUsagePage() {
  const [period, setPeriod] = useState('7d');
  const stats = mockDashboardStats;

  const pieData = stats.topAgents.map((a) => ({
    name: a.name,
    value: a.tokens,
  }));

  const totalSpent = stats.usageTrend.reduce((acc, d) => acc + d.cost, 0);

  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <Box>
          <Title order={2}>Token Usage</Title>
          <Text size="sm" c="dimmed">Monitor token consumption and manage billing</Text>
        </Box>
        <Button leftSection={<IconCreditCard size={16} />} variant="gradient"
          gradient={{ from: 'brand.5', to: 'accent.5', deg: 135 }}>
          Purchase Tokens
        </Button>
      </Group>

      {/* ── Stats ── */}
      <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }}>
        <StatCard
          title="Token Balance"
          value={stats.tokenBalance}
          icon={IconCoins}
          color="brand"
          trend={{ value: -8, label: 'vs last week' }}
        />
        <StatCard
          title="Used Today"
          value={stats.tokensUsedToday}
          icon={IconTrendingUp}
          color="violet"
          subtitle={`$${(stats.tokensUsedToday * 0.0002).toFixed(2)} estimated cost`}
        />
        <StatCard
          title="7-Day Spend"
          value={`$${totalSpent.toFixed(2)}`}
          icon={IconChartBar}
          color="teal"
          trend={{ value: 12, label: 'vs prior week' }}
        />
        <StatCard
          title="Alerts"
          value="1 Active"
          icon={IconAlertTriangle}
          color="orange"
          subtitle="80% threshold reached"
        />
      </SimpleGrid>

      {/* ── Charts ── */}
      <SimpleGrid cols={{ base: 1, md: 2 }}>
        <Paper p="lg" radius="md" shadow="sm" withBorder>
          <Group justify="space-between" mb="md">
            <Text fw={600}>Usage Trend</Text>
            <SegmentedControl
              value={period}
              onChange={setPeriod}
              size="xs"
              data={[
                { value: '24h', label: '24h' },
                { value: '7d', label: '7d' },
                { value: '30d', label: '30d' },
                { value: '90d', label: '90d' },
              ]}
            />
          </Group>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={stats.usageTrend}>
              <defs>
                <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#9333ea" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v) => v.slice(5)} />
              <YAxis tick={{ fontSize: 11 }} />
              <RechartsTooltip />
              <Area type="monotone" dataKey="tokens" stroke="#9333ea" fill="url(#costGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Paper>

        <Paper p="lg" radius="md" shadow="sm" withBorder>
          <Text fw={600} mb="md">Usage by Agent</Text>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <RechartsTooltip />
            </PieChart>
          </ResponsiveContainer>
        </Paper>
      </SimpleGrid>

      {/* ── Cost Breakdown Table ── */}
      <Paper p="lg" radius="md" shadow="sm" withBorder>
        <Text fw={600} mb="md">Cost Breakdown by Agent</Text>
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Agent</Table.Th>
              <Table.Th>Executions</Table.Th>
              <Table.Th>Tokens Used</Table.Th>
              <Table.Th>% of Total</Table.Th>
              <Table.Th>Est. Cost</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {stats.topAgents.map((agent, i) => {
              const totalTokens = stats.topAgents.reduce((a, b) => a + b.tokens, 0);
              const pct = (agent.tokens / totalTokens * 100).toFixed(1);
              return (
                <Table.Tr key={agent.name}>
                  <Table.Td>
                    <Group gap="xs">
                      <Box w={10} h={10} style={{ borderRadius: '50%', background: COLORS[i] }} />
                      <Text size="sm" fw={500}>{agent.name}</Text>
                    </Group>
                  </Table.Td>
                  <Table.Td>{agent.executions}</Table.Td>
                  <Table.Td>{agent.tokens.toLocaleString()}</Table.Td>
                  <Table.Td>
                    <Group gap="xs">
                      <Progress value={parseFloat(pct)} size="sm" w={80} color={COLORS[i]} />
                      <Text size="xs">{pct}%</Text>
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" fw={500}>${(agent.tokens * 0.0002).toFixed(2)}</Text>
                  </Table.Td>
                </Table.Tr>
              );
            })}
          </Table.Tbody>
        </Table>
      </Paper>

      {/* ── Token Packages ── */}
      <Box>
        <Title order={3} mb="sm">Purchase Tokens</Title>
        <Text size="sm" c="dimmed" mb="md">Bulk discounts available for larger packages</Text>

        <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }}>
          {mockTokenPackages.map((pkg) => (
            <Card key={pkg.id} padding="lg" radius="md" withBorder
              style={{ borderColor: pkg.popular ? 'var(--mantine-color-brand-5)' : undefined, borderWidth: pkg.popular ? 2 : 1, position: 'relative' }}>
              {pkg.popular && (
                <Badge
                  color="brand"
                  variant="filled"
                  size="sm"
                  style={{ position: 'absolute', top: -10, right: 12 }}
                  leftSection={<IconStar size={10} />}
                >
                  Most Popular
                </Badge>
              )}
              <Stack align="center" gap="sm">
                <Text size="lg" fw={800}>{pkg.name}</Text>
                <RingProgress
                  size={80}
                  thickness={6}
                  sections={[{ value: Math.min(100, pkg.tokens / 10000), color: 'brand' }]}
                  label={<Text size="xs" ta="center" fw={700}>{(pkg.tokens / 1000)}k</Text>}
                />
                <Text size="sm" c="dimmed">{pkg.tokens.toLocaleString()} tokens</Text>
                <Group gap={4} align="baseline">
                  <Text size="xl" fw={800}>${pkg.price}</Text>
                  {pkg.discount > 0 && (
                    <Badge variant="light" color="green" size="xs">{pkg.discount}% off</Badge>
                  )}
                </Group>
                <Text size="xs" c="dimmed">
                  ${(pkg.price / pkg.tokens * 1000).toFixed(3)}/1k tokens
                </Text>
                <Button fullWidth variant={pkg.popular ? 'filled' : 'light'} mt="xs">
                  Purchase
                </Button>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      </Box>
    </Stack>
  );
}
