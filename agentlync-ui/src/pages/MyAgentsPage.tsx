import {
  Title, Group, Text, Paper, Stack, Box, SimpleGrid, Badge, Table,
  Avatar, Button, ActionIcon, Tooltip, TextInput,
} from '@mantine/core';
import {
  IconRobot, IconPlayerPlay, IconSettings, IconSearch,
  IconClock, IconTrendingUp,
} from '@tabler/icons-react';
import { mockHiredAgents, mockExecutions } from '../data/mock';
import { ExecutionStatusBadge } from '../components/common/ExecutionStatusBadge';
import type { Agent } from '../types';

interface MyAgentsPageProps {
  onViewAgent: (agent: Agent) => void;
}

export function MyAgentsPage({ onViewAgent }: MyAgentsPageProps) {
  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <Box>
          <Title order={2}>My Agents</Title>
          <Text size="sm" c="dimmed">Agents hired by your organization</Text>
        </Box>
        <TextInput placeholder="Search hired agents..." leftSection={<IconSearch size={16} />} w={250} />
      </Group>

      {/* ── Hired Agents Grid ── */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
        {mockHiredAgents.map((ha) => (
          <Paper
            key={ha.id}
            p="md"
            radius="md"
            withBorder
            style={{ cursor: 'pointer', transition: 'all 200ms' }}
            onClick={() => onViewAgent(ha.agent)}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <Group gap="sm" mb="sm">
              <Avatar size={40} radius="md" style={{ fontSize: 20, background: `${ha.agent.coverColor}22` }}>
                {ha.agent.avatar}
              </Avatar>
              <Box flex={1}>
                <Text size="sm" fw={700} lineClamp={1}>{ha.agent.name}</Text>
                <Text size="xs" c="dimmed">v{ha.agent.version}</Text>
              </Box>
            </Group>

            <Group gap="lg" mb="sm">
              <Box>
                <Text size="xs" c="dimmed">Runs</Text>
                <Text size="sm" fw={700}>{ha.executionCount}</Text>
              </Box>
              <Box>
                <Text size="xs" c="dimmed">Last Run</Text>
                <Text size="xs" fw={500}>
                  {ha.lastExecutedAt
                    ? new Date(ha.lastExecutedAt).toLocaleDateString()
                    : 'Never'}
                </Text>
              </Box>
            </Group>

            <Group gap="xs">
              <Button
                variant="filled"
                size="xs"
                leftSection={<IconPlayerPlay size={14} />}
                flex={1}
                onClick={(e) => e.stopPropagation()}
              >
                Run
              </Button>
              <Tooltip label="Configure">
                <ActionIcon variant="light" size="md" onClick={(e) => e.stopPropagation()}>
                  <IconSettings size={16} />
                </ActionIcon>
              </Tooltip>
            </Group>
          </Paper>
        ))}
      </SimpleGrid>

      {/* ── Recent Executions ── */}
      <Paper p="lg" radius="md" shadow="sm" withBorder>
        <Group justify="space-between" mb="md">
          <Group gap="sm">
            <IconClock size={20} color="var(--mantine-color-dimmed)" />
            <Text fw={600}>Recent Executions</Text>
          </Group>
          <Badge variant="light" size="sm">{mockExecutions.length} total</Badge>
        </Group>

        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Agent</Table.Th>
              <Table.Th>Triggered By</Table.Th>
              <Table.Th>Mode</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Tokens</Table.Th>
              <Table.Th>Duration</Table.Th>
              <Table.Th>Time</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {mockExecutions.map((exec) => (
              <Table.Tr key={exec.id}>
                <Table.Td>
                  <Text size="sm" fw={500}>{exec.agentName}</Text>
                </Table.Td>
                <Table.Td><Text size="sm">{exec.triggeredBy}</Text></Table.Td>
                <Table.Td><Badge variant="outline" size="xs" color="gray">{exec.mode}</Badge></Table.Td>
                <Table.Td><ExecutionStatusBadge status={exec.status} /></Table.Td>
                <Table.Td><Text size="sm">{exec.tokensUsed.toLocaleString()}</Text></Table.Td>
                <Table.Td>
                  <Text size="sm">{exec.duration ? `${(exec.duration / 1000).toFixed(1)}s` : '—'}</Text>
                </Table.Td>
                <Table.Td>
                  <Text size="xs" c="dimmed">{new Date(exec.startedAt).toLocaleString()}</Text>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>
    </Stack>
  );
}
