import {
  Title, Group, Text, Paper, Stack, Badge, Avatar, Rating, Button, Box,
  Tabs, SimpleGrid, Code, List, ThemeIcon, Divider, Timeline, Table,
  Tooltip, Progress,
} from '@mantine/core';
import {
  IconPlayerPlay, IconPlus, IconCheck, IconArrowLeft, IconCode,
  IconFileText, IconStar, IconClock, IconCoins, IconShieldCheck,
  IconBrandGithub, IconApi, IconSettings,
} from '@tabler/icons-react';
import type { Agent } from '../types';
import { mockExecutions } from '../data/mock';
import { ExecutionStatusBadge } from '../components/common/ExecutionStatusBadge';

interface AgentDetailPageProps {
  agent: Agent;
  isHired: boolean;
  onBack: () => void;
}

export function AgentDetailPage({ agent, isHired, onBack }: AgentDetailPageProps) {
  const agentExecutions = mockExecutions.filter((e) => e.agentId === agent.id);

  return (
    <Stack gap="lg">
      {/* ── Back + Header ── */}
      <Button variant="subtle" leftSection={<IconArrowLeft size={16} />} onClick={onBack} w="fit-content">
        Back to Marketplace
      </Button>

      <Paper
        p="xl"
        radius="md"
        style={{ background: `linear-gradient(135deg, ${agent.coverColor}22, ${agent.coverColor}08)` }}
        withBorder
      >
        <Group justify="space-between" align="flex-start" wrap="wrap">
          <Group gap="md">
            <Avatar size={72} radius="lg" style={{ fontSize: 36, background: `${agent.coverColor}33` }}>
              {agent.avatar}
            </Avatar>
            <Box>
              <Group gap="sm">
                <Title order={2}>{agent.name}</Title>
                {agent.author.verified && (
                  <Tooltip label="Verified Publisher">
                    <Badge color="blue" variant="filled" size="sm" circle>✓</Badge>
                  </Tooltip>
                )}
              </Group>
              <Text size="sm" c="dimmed" mt={2}>
                by {agent.author.name} · v{agent.version} · {agent.source}
              </Text>
              <Group gap="sm" mt="xs">
                <Group gap={4}>
                  <Rating value={agent.rating} readOnly size="sm" fractions={2} />
                  <Text size="sm" fw={500}>{agent.rating}</Text>
                  <Text size="xs" c="dimmed">({agent.reviewCount} reviews)</Text>
                </Group>
                <Divider orientation="vertical" />
                <Text size="sm" c="dimmed">{agent.usageCount.toLocaleString()} runs</Text>
              </Group>
            </Box>
          </Group>

          <Stack gap="xs" align="flex-end">
            {isHired ? (
              <Group gap="xs">
                <Button leftSection={<IconPlayerPlay size={16} />} size="md">Run Agent</Button>
                <Badge leftSection={<IconCheck size={12} />} variant="light" color="green" size="lg">
                  Hired
                </Badge>
              </Group>
            ) : (
              <Button leftSection={<IconPlus size={16} />} size="md" variant="gradient"
                gradient={{ from: 'brand.5', to: 'accent.5', deg: 135 }}>
                Hire Agent
              </Button>
            )}
            <Group gap={4}>
              <IconCoins size={14} color="var(--mantine-color-dimmed)" />
              <Text size="xs" c="dimmed">
                Est. {agent.tokenEstimate.min}–{agent.tokenEstimate.max} tokens/run
              </Text>
            </Group>
          </Stack>
        </Group>
      </Paper>

      {/* ── Tags ── */}
      <Group gap="xs">
        {agent.tags.map((tag) => (
          <Badge key={tag} variant="light" color="gray" size="sm">{tag}</Badge>
        ))}
      </Group>

      {/* ── Tabs ── */}
      <Tabs defaultValue="overview">
        <Tabs.List>
          <Tabs.Tab value="overview" leftSection={<IconFileText size={16} />}>Overview</Tabs.Tab>
          <Tabs.Tab value="io" leftSection={<IconCode size={16} />}>Input / Output</Tabs.Tab>
          <Tabs.Tab value="executions" leftSection={<IconClock size={16} />}>Executions</Tabs.Tab>
          <Tabs.Tab value="config" leftSection={<IconSettings size={16} />}>Configuration</Tabs.Tab>
        </Tabs.List>

        {/* ── Overview Tab ── */}
        <Tabs.Panel value="overview" pt="md">
          <SimpleGrid cols={{ base: 1, md: 2 }}>
            <Stack gap="md">
              <Paper p="md" radius="md" withBorder>
                <Text fw={600} mb="xs">Problem Solved</Text>
                <Text size="sm" c="dimmed">{agent.problemSolved}</Text>
              </Paper>

              <Paper p="md" radius="md" withBorder>
                <Text fw={600} mb="xs">Description</Text>
                <Text size="sm" c="dimmed">{agent.longDescription}</Text>
              </Paper>

              <Paper p="md" radius="md" withBorder>
                <Text fw={600} mb="xs">Capabilities</Text>
                <List spacing="xs" size="sm">
                  {agent.capabilities.map((cap) => (
                    <List.Item key={cap} icon={
                      <ThemeIcon size={20} radius="xl" variant="light" color="green">
                        <IconCheck size={12} />
                      </ThemeIcon>
                    }>
                      {cap}
                    </List.Item>
                  ))}
                </List>
              </Paper>
            </Stack>

            <Stack gap="md">
              <Paper p="md" radius="md" withBorder>
                <Text fw={600} mb="md">Agent Details</Text>
                <Stack gap="xs">
                  <Group justify="space-between">
                    <Text size="sm" c="dimmed">Category</Text>
                    <Badge variant="light">{agent.category}</Badge>
                  </Group>
                  <Divider />
                  <Group justify="space-between">
                    <Text size="sm" c="dimmed">Source</Text>
                    <Text size="sm" fw={500}>{agent.source}</Text>
                  </Group>
                  <Divider />
                  <Group justify="space-between">
                    <Text size="sm" c="dimmed">Pricing</Text>
                    <Text size="sm" fw={500}>{agent.pricing.model}</Text>
                  </Group>
                  <Divider />
                  <Group justify="space-between">
                    <Text size="sm" c="dimmed">Version</Text>
                    <Text size="sm" fw={500}>{agent.version}</Text>
                  </Group>
                  <Divider />
                  <Group justify="space-between">
                    <Text size="sm" c="dimmed">Published</Text>
                    <Text size="sm">{new Date(agent.createdAt).toLocaleDateString()}</Text>
                  </Group>
                  <Divider />
                  <Group justify="space-between">
                    <Text size="sm" c="dimmed">Last Updated</Text>
                    <Text size="sm">{new Date(agent.updatedAt).toLocaleDateString()}</Text>
                  </Group>
                  {agent.llmRequirements && (
                    <>
                      <Divider />
                      <Group justify="space-between">
                        <Text size="sm" c="dimmed">LLM Required</Text>
                        <Text size="sm" fw={500}>
                          {agent.llmRequirements.provider} / {agent.llmRequirements.model}
                        </Text>
                      </Group>
                    </>
                  )}
                </Stack>
              </Paper>

              <Paper p="md" radius="md" withBorder>
                <Text fw={600} mb="xs">Token Estimate</Text>
                <Group justify="space-between" mb="xs">
                  <Text size="sm" c="dimmed">Per execution</Text>
                  <Text size="sm" fw={500}>
                    {agent.tokenEstimate.min.toLocaleString()} – {agent.tokenEstimate.max.toLocaleString()} tokens
                  </Text>
                </Group>
                <Progress.Root size="lg" radius="md">
                  <Progress.Section value={30} color="green">
                    <Progress.Label>Min</Progress.Label>
                  </Progress.Section>
                  <Progress.Section value={50} color="brand">
                    <Progress.Label>Typical</Progress.Label>
                  </Progress.Section>
                  <Progress.Section value={20} color="orange">
                    <Progress.Label>Max</Progress.Label>
                  </Progress.Section>
                </Progress.Root>
              </Paper>
            </Stack>
          </SimpleGrid>
        </Tabs.Panel>

        {/* ── Input/Output Tab ── */}
        <Tabs.Panel value="io" pt="md">
          <SimpleGrid cols={{ base: 1, md: 2 }}>
            <Paper p="md" radius="md" withBorder>
              <Group gap="xs" mb="md">
                <ThemeIcon variant="light" color="blue"><IconApi size={18} /></ThemeIcon>
                <Text fw={600}>Input Format</Text>
              </Group>
              <Text size="sm" c="dimmed" mb="md">{agent.inputFormat}</Text>
              <Code block>{JSON.stringify({
                example_input: agent.category === 'banking'
                  ? { logFile: 'cob_20260325.log', serviceName: 'EB.EOD' }
                  : { file: 'document.pdf', extractFields: ['name', 'date', 'amount'] },
              }, null, 2)}</Code>
            </Paper>

            <Paper p="md" radius="md" withBorder>
              <Group gap="xs" mb="md">
                <ThemeIcon variant="light" color="green"><IconFileText size={18} /></ThemeIcon>
                <Text fw={600}>Output Format</Text>
              </Group>
              <Text size="sm" c="dimmed" mb="md">{agent.outputFormat}</Text>
              <Code block>{JSON.stringify({
                example_output: agent.category === 'banking'
                  ? { rootCause: 'STMT.ENTRY timeout', severity: 'high', suggestedFix: 'Increase timeout in SYSTEM.PARAMETERS' }
                  : { extractedFields: { name: 'John Doe', date: '2026-03-25', amount: 1500.00 }, confidence: 0.97 },
              }, null, 2)}</Code>
            </Paper>
          </SimpleGrid>
        </Tabs.Panel>

        {/* ── Executions Tab ── */}
        <Tabs.Panel value="executions" pt="md">
          {agentExecutions.length > 0 ? (
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>ID</Table.Th>
                  <Table.Th>Triggered By</Table.Th>
                  <Table.Th>Mode</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Tokens</Table.Th>
                  <Table.Th>Duration</Table.Th>
                  <Table.Th>Started</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {agentExecutions.map((exec) => (
                  <Table.Tr key={exec.id}>
                    <Table.Td><Code size="xs">{exec.id}</Code></Table.Td>
                    <Table.Td>{exec.triggeredBy}</Table.Td>
                    <Table.Td><Badge variant="outline" size="xs">{exec.mode}</Badge></Table.Td>
                    <Table.Td><ExecutionStatusBadge status={exec.status} /></Table.Td>
                    <Table.Td>{exec.tokensUsed.toLocaleString()}</Table.Td>
                    <Table.Td>{exec.duration ? `${(exec.duration / 1000).toFixed(1)}s` : '—'}</Table.Td>
                    <Table.Td>
                      <Text size="xs">{new Date(exec.startedAt).toLocaleString()}</Text>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          ) : (
            <Paper p="xl" ta="center" withBorder radius="md">
              <Text size="xl" mb="xs">📋</Text>
              <Text fw={500}>No executions yet</Text>
              <Text size="sm" c="dimmed">Hire this agent and run it to see execution history</Text>
            </Paper>
          )}
        </Tabs.Panel>

        {/* ── Configuration Tab ── */}
        <Tabs.Panel value="config" pt="md">
          <SimpleGrid cols={{ base: 1, md: 2 }}>
            <Paper p="md" radius="md" withBorder>
              <Text fw={600} mb="md">Execution Modes</Text>
              <Stack gap="xs">
                <Group gap="xs">
                  <Badge variant="filled" color="brand" size="sm">Manual</Badge>
                  <Text size="sm">Trigger via UI or API call</Text>
                </Group>
                <Group gap="xs">
                  <Badge variant="filled" color="violet" size="sm">Scheduled</Badge>
                  <Text size="sm">Run on a cron schedule</Text>
                </Group>
                <Group gap="xs">
                  <Badge variant="filled" color="teal" size="sm">Event-Driven</Badge>
                  <Text size="sm">Trigger on system events (webhooks)</Text>
                </Group>
              </Stack>
            </Paper>

            <Paper p="md" radius="md" withBorder>
              <Text fw={600} mb="md">LLM Configuration</Text>
              <Stack gap="xs">
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Default Provider</Text>
                  <Text size="sm" fw={500}>{agent.llmRequirements?.provider || 'Any'}</Text>
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Default Model</Text>
                  <Text size="sm" fw={500}>{agent.llmRequirements?.model || 'Auto'}</Text>
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Min Context Window</Text>
                  <Text size="sm" fw={500}>
                    {agent.llmRequirements?.minContext?.toLocaleString() || 'N/A'} tokens
                  </Text>
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Override Allowed</Text>
                  <Badge variant="light" color="green" size="sm">Yes</Badge>
                </Group>
              </Stack>
            </Paper>
          </SimpleGrid>
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
