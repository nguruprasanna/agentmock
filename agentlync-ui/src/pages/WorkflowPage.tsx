import { useState, useCallback, useMemo } from 'react';
import {
  Title, Group, Text, Paper, Stack, Badge, Button, Box, Select,
  SimpleGrid, ActionIcon, Tooltip, TextInput, Modal,
} from '@mantine/core';
import {
  IconPlus, IconPlayerPlay, IconTopologyStarRing3, IconTrash,
  IconEdit, IconCopy, IconDotsVertical,
} from '@tabler/icons-react';
import ReactFlow, {
  Background, Controls, MiniMap, MarkerType,
  type Node, type Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { mockWorkflows } from '../data/mock';
import type { Workflow } from '../types';

// ── Custom Node Components ──────────────────────────────────────────────────

function TriggerNode({ data }: { data: { label: string } }) {
  return (
    <Box style={{
      background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)', border: '2px solid #4caf50',
      borderRadius: 12, padding: '12px 20px', minWidth: 140, textAlign: 'center',
    }}>
      <Text size="xs" c="dimmed" fw={600}>TRIGGER</Text>
      <Text size="sm" fw={700}>{data.label}</Text>
    </Box>
  );
}

function AgentNode({ data }: { data: { label: string; agentAvatar?: string; agentName?: string } }) {
  return (
    <Box style={{
      background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)', border: '2px solid #2196f3',
      borderRadius: 12, padding: '12px 20px', minWidth: 160, textAlign: 'center',
    }}>
      <Text size="lg" mb={2}>{data.agentAvatar || '🤖'}</Text>
      <Text size="xs" c="dimmed" fw={600}>AGENT</Text>
      <Text size="sm" fw={700}>{data.label}</Text>
      {data.agentName && <Text size="xs" c="dimmed">{data.agentName}</Text>}
    </Box>
  );
}

function ConditionNode({ data }: { data: { label: string } }) {
  return (
    <Box style={{
      background: 'linear-gradient(135deg, #fff3e0, #ffe0b2)', border: '2px solid #ff9800',
      borderRadius: 12, padding: '12px 20px', minWidth: 130, textAlign: 'center',
      transform: 'rotate(0deg)',
    }}>
      <Text size="xs" c="dimmed" fw={600}>CONDITION</Text>
      <Text size="sm" fw={700}>{data.label}</Text>
    </Box>
  );
}

function OutputNode({ data }: { data: { label: string } }) {
  return (
    <Box style={{
      background: 'linear-gradient(135deg, #f3e5f5, #e1bee7)', border: '2px solid #9c27b0',
      borderRadius: 12, padding: '12px 20px', minWidth: 130, textAlign: 'center',
    }}>
      <Text size="xs" c="dimmed" fw={600}>OUTPUT</Text>
      <Text size="sm" fw={700}>{data.label}</Text>
    </Box>
  );
}

const nodeTypes = {
  trigger: TriggerNode,
  agent: AgentNode,
  condition: ConditionNode,
  output: OutputNode,
};

export function WorkflowPage() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(mockWorkflows[0]);

  const flowNodes: Node[] = useMemo(() =>
    selectedWorkflow?.nodes.map((n) => ({
      id: n.id,
      type: n.type,
      position: n.position,
      data: n.data,
      draggable: true,
    })) || [], [selectedWorkflow]);

  const flowEdges: Edge[] = useMemo(() =>
    selectedWorkflow?.edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.label,
      animated: true,
      style: { stroke: '#00afff', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#00afff' },
      labelStyle: { fontSize: 11, fontWeight: 600 },
    })) || [], [selectedWorkflow]);

  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <Box>
          <Title order={2}>Agent Workflows</Title>
          <Text size="sm" c="dimmed">
            Connect agents into automated workflows ("Agent Lync")
          </Text>
        </Box>
        <Button leftSection={<IconPlus size={16} />} variant="gradient"
          gradient={{ from: 'brand.5', to: 'accent.5', deg: 135 }}>
          New Workflow
        </Button>
      </Group>

      {/* ── Workflow List ── */}
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
        {mockWorkflows.map((wf) => (
          <Paper
            key={wf.id}
            p="md"
            radius="md"
            withBorder
            style={{
              cursor: 'pointer',
              borderColor: selectedWorkflow?.id === wf.id ? 'var(--mantine-color-brand-5)' : undefined,
              borderWidth: selectedWorkflow?.id === wf.id ? 2 : 1,
              transition: 'all 200ms',
            }}
            onClick={() => setSelectedWorkflow(wf)}
          >
            <Group justify="space-between" mb="xs">
              <Group gap="xs">
                <IconTopologyStarRing3 size={18} color="var(--mantine-color-brand-5)" />
                <Text size="sm" fw={700}>{wf.name}</Text>
              </Group>
              <Badge
                variant="light"
                color={wf.status === 'active' ? 'green' : wf.status === 'paused' ? 'orange' : 'gray'}
                size="xs"
              >
                {wf.status}
              </Badge>
            </Group>
            <Text size="xs" c="dimmed" lineClamp={2}>{wf.description}</Text>
            <Group gap="xs" mt="sm">
              <Badge variant="outline" size="xs" color="gray">
                {wf.nodes.filter(n => n.type === 'agent').length} agents
              </Badge>
              <Badge variant="outline" size="xs" color="gray">
                {wf.nodes.length} nodes
              </Badge>
            </Group>
          </Paper>
        ))}

        {/* New workflow placeholder */}
        <Paper
          p="md"
          radius="md"
          withBorder
          style={{
            cursor: 'pointer', borderStyle: 'dashed',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            minHeight: 120,
          }}
        >
          <Stack align="center" gap="xs">
            <IconPlus size={24} color="var(--mantine-color-dimmed)" />
            <Text size="sm" c="dimmed">Create New Workflow</Text>
          </Stack>
        </Paper>
      </SimpleGrid>

      {/* ── Flow Editor ── */}
      {selectedWorkflow && (
        <Paper radius="md" withBorder style={{ overflow: 'hidden' }}>
          <Group justify="space-between" p="md" style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}>
            <Group gap="sm">
              <IconTopologyStarRing3 size={20} color="var(--mantine-color-brand-5)" />
              <Text fw={700}>{selectedWorkflow.name}</Text>
              <Badge variant="light" color={selectedWorkflow.status === 'active' ? 'green' : 'gray'} size="sm">
                {selectedWorkflow.status}
              </Badge>
            </Group>
            <Group gap="xs">
              <Tooltip label="Run Workflow">
                <ActionIcon variant="light" color="green"><IconPlayerPlay size={18} /></ActionIcon>
              </Tooltip>
              <Tooltip label="Edit">
                <ActionIcon variant="light"><IconEdit size={18} /></ActionIcon>
              </Tooltip>
              <Tooltip label="Duplicate">
                <ActionIcon variant="light"><IconCopy size={18} /></ActionIcon>
              </Tooltip>
              <Tooltip label="Delete">
                <ActionIcon variant="light" color="red"><IconTrash size={18} /></ActionIcon>
              </Tooltip>
            </Group>
          </Group>

          <Box style={{ height: 500 }}>
            <ReactFlow
              nodes={flowNodes}
              edges={flowEdges}
              nodeTypes={nodeTypes}
              fitView
              attributionPosition="bottom-left"
            >
              <Background color="#e0e0e0" gap={20} />
              <Controls />
              <MiniMap
                nodeStrokeColor="#00afff"
                nodeColor="#e3f2fd"
                style={{ borderRadius: 8 }}
              />
            </ReactFlow>
          </Box>
        </Paper>
      )}
    </Stack>
  );
}
