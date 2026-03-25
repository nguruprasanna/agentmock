import {
  Card, Group, Text, Badge, Stack, Avatar, Rating, Button, Box, Tooltip,
} from '@mantine/core';
import { IconPlayerPlay, IconPlus, IconCheck } from '@tabler/icons-react';
import type { Agent } from '../../types';

interface AgentCardProps {
  agent: Agent;
  isHired?: boolean;
  onView?: (agent: Agent) => void;
  onHire?: (agent: Agent) => void;
  onRun?: (agent: Agent) => void;
}

const categoryColors: Record<string, string> = {
  banking: 'blue',
  devops: 'orange',
  'ai-workflows': 'violet',
  productivity: 'teal',
};

const sourceLabels: Record<string, string> = {
  svarm: 'Svarm',
  flowise: 'Flowise',
  embedded: 'Embedded',
  'external-api': 'API',
};

export function AgentCard({ agent, isHired, onView, onHire, onRun }: AgentCardProps) {
  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      style={{ cursor: 'pointer', transition: 'all 200ms', position: 'relative' }}
      onClick={() => onView?.(agent)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = 'var(--mantine-shadow-lg)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--mantine-shadow-sm)';
      }}
    >
      {/* Top color bar */}
      <Box
        style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 4,
          background: agent.coverColor, borderRadius: 'var(--mantine-radius-md) var(--mantine-radius-md) 0 0',
        }}
      />

      <Stack gap="sm">
        <Group justify="space-between" align="flex-start">
          <Group gap="sm">
            <Avatar size={48} radius="md" style={{ fontSize: 24, background: `${agent.coverColor}22` }}>
              {agent.avatar}
            </Avatar>
            <Box>
              <Group gap={6}>
                <Text fw={700} size="md" lh={1.2}>{agent.name}</Text>
                {agent.author.verified && (
                  <Tooltip label="Verified Publisher">
                    <Badge size="xs" circle color="blue" variant="filled">✓</Badge>
                  </Tooltip>
                )}
              </Group>
              <Text size="xs" c="dimmed">{agent.author.name} · v{agent.version}</Text>
            </Box>
          </Group>

          <Badge variant="light" color={categoryColors[agent.category]} size="sm">
            {agent.category}
          </Badge>
        </Group>

        <Text size="sm" c="dimmed" lineClamp={2} lh={1.4}>
          {agent.description}
        </Text>

        <Group gap="xs" wrap="wrap">
          {agent.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" size="xs" color="gray">{tag}</Badge>
          ))}
          {agent.tags.length > 3 && (
            <Badge variant="outline" size="xs" color="gray">+{agent.tags.length - 3}</Badge>
          )}
        </Group>

        <Group justify="space-between" align="center">
          <Group gap="xs">
            <Rating value={agent.rating} readOnly size="xs" fractions={2} />
            <Text size="xs" c="dimmed">({agent.reviewCount})</Text>
          </Group>
          <Group gap={4}>
            <Badge variant="light" size="xs" color="gray">
              {sourceLabels[agent.source]}
            </Badge>
            <Text size="xs" c="dimmed">{agent.usageCount.toLocaleString()} runs</Text>
          </Group>
        </Group>

        <Group gap="xs" mt={4}>
          {isHired ? (
            <>
              <Button
                variant="filled"
                size="xs"
                leftSection={<IconPlayerPlay size={14} />}
                onClick={(e) => { e.stopPropagation(); onRun?.(agent); }}
                flex={1}
              >
                Run
              </Button>
              <Badge leftSection={<IconCheck size={12} />} variant="light" color="green" size="lg">
                Hired
              </Badge>
            </>
          ) : (
            <Button
              variant="light"
              size="xs"
              leftSection={<IconPlus size={14} />}
              onClick={(e) => { e.stopPropagation(); onHire?.(agent); }}
              fullWidth
            >
              Hire Agent
            </Button>
          )}
        </Group>
      </Stack>
    </Card>
  );
}
