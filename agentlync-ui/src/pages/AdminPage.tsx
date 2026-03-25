import { useState } from 'react';
import {
  Title, Group, Text, Paper, Stack, Badge, Button, Box, Tabs, Table,
  TextInput, Select, Switch, SimpleGrid, Avatar, ActionIcon, Tooltip,
  Modal, Divider, Code, ThemeIcon, Card, Progress,
} from '@mantine/core';
import {
  IconSettings, IconRobot, IconUsers, IconKey, IconCloud, IconPlus,
  IconCheck, IconX, IconEdit, IconTrash, IconUpload, IconEye,
  IconShieldCheck, IconBuildingBank, IconApi,
} from '@tabler/icons-react';
import { mockAgents, mockOrg, mockLlmProviders } from '../data/mock';

export function AdminPage() {
  const [agentFilter, setAgentFilter] = useState('all');

  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <Box>
          <Title order={2}>Admin Panel</Title>
          <Text size="sm" c="dimmed">Platform management and agent administration</Text>
        </Box>
        <Badge variant="light" color="red" size="lg" leftSection={<IconShieldCheck size={14} />}>
          Admin Access
        </Badge>
      </Group>

      <Tabs defaultValue="agents">
        <Tabs.List>
          <Tabs.Tab value="agents" leftSection={<IconRobot size={16} />}>Agent Management</Tabs.Tab>
          <Tabs.Tab value="org" leftSection={<IconUsers size={16} />}>Organization</Tabs.Tab>
          <Tabs.Tab value="llm" leftSection={<IconCloud size={16} />}>LLM Configuration</Tabs.Tab>
          <Tabs.Tab value="import" leftSection={<IconUpload size={16} />}>Import Agents</Tabs.Tab>
        </Tabs.List>

        {/* ── Agent Management ── */}
        <Tabs.Panel value="agents" pt="md">
          <Stack gap="md">
            <Group justify="space-between">
              <Group gap="sm">
                <TextInput placeholder="Search agents..." leftSection={<IconRobot size={14} />} w={250} />
                <Select
                  value={agentFilter}
                  onChange={(v) => setAgentFilter(v || 'all')}
                  data={[
                    { value: 'all', label: 'All Status' },
                    { value: 'approved', label: 'Approved' },
                    { value: 'pending', label: 'Pending Review' },
                    { value: 'rejected', label: 'Rejected' },
                  ]}
                  w={160}
                />
              </Group>
              <Button leftSection={<IconPlus size={16} />}>Publish Agent</Button>
            </Group>

            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Agent</Table.Th>
                  <Table.Th>Category</Table.Th>
                  <Table.Th>Source</Table.Th>
                  <Table.Th>Visibility</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Usage</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {mockAgents.map((agent) => (
                  <Table.Tr key={agent.id}>
                    <Table.Td>
                      <Group gap="sm">
                        <Avatar size={32} radius="md" style={{ fontSize: 16 }}>{agent.avatar}</Avatar>
                        <Box>
                          <Text size="sm" fw={600}>{agent.name}</Text>
                          <Text size="xs" c="dimmed">v{agent.version}</Text>
                        </Box>
                      </Group>
                    </Table.Td>
                    <Table.Td><Badge variant="light" size="xs">{agent.category}</Badge></Table.Td>
                    <Table.Td><Text size="sm">{agent.source}</Text></Table.Td>
                    <Table.Td>
                      <Badge
                        variant="outline"
                        size="xs"
                        color={agent.visibility === 'public' ? 'green' : agent.visibility === 'private' ? 'red' : 'blue'}
                      >
                        {agent.visibility}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Badge
                        variant="light"
                        size="xs"
                        color={agent.approvalStatus === 'approved' ? 'green' : agent.approvalStatus === 'pending' ? 'orange' : 'red'}
                      >
                        {agent.approvalStatus}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{agent.usageCount.toLocaleString()}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Group gap={4}>
                        <Tooltip label="View">
                          <ActionIcon variant="subtle" size="sm"><IconEye size={14} /></ActionIcon>
                        </Tooltip>
                        <Tooltip label="Edit">
                          <ActionIcon variant="subtle" size="sm"><IconEdit size={14} /></ActionIcon>
                        </Tooltip>
                        {agent.approvalStatus === 'pending' && (
                          <>
                            <Tooltip label="Approve">
                              <ActionIcon variant="subtle" size="sm" color="green"><IconCheck size={14} /></ActionIcon>
                            </Tooltip>
                            <Tooltip label="Reject">
                              <ActionIcon variant="subtle" size="sm" color="red"><IconX size={14} /></ActionIcon>
                            </Tooltip>
                          </>
                        )}
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Stack>
        </Tabs.Panel>

        {/* ── Organization Tab ── */}
        <Tabs.Panel value="org" pt="md">
          <SimpleGrid cols={{ base: 1, md: 2 }}>
            <Paper p="lg" radius="md" withBorder>
              <Group justify="space-between" mb="md">
                <Text fw={600}>Organization Details</Text>
                <Button variant="light" size="xs" leftSection={<IconEdit size={14} />}>Edit</Button>
              </Group>
              <Stack gap="sm">
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Name</Text>
                  <Text size="sm" fw={500}>{mockOrg.name}</Text>
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Plan</Text>
                  <Badge variant="light" color="brand">{mockOrg.plan}</Badge>
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">SSO</Text>
                  <Group gap="xs">
                    <Badge variant="light" color="green" size="sm">Enabled</Badge>
                    <Text size="xs" c="dimmed">{mockOrg.settings.ssoProvider}</Text>
                  </Group>
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Created</Text>
                  <Text size="sm">{new Date(mockOrg.createdAt).toLocaleDateString()}</Text>
                </Group>
              </Stack>
            </Paper>

            <Paper p="lg" radius="md" withBorder>
              <Group justify="space-between" mb="md">
                <Text fw={600}>Team Members ({mockOrg.members.length})</Text>
                <Button variant="light" size="xs" leftSection={<IconPlus size={14} />}>Invite</Button>
              </Group>
              <Stack gap="sm">
                {mockOrg.members.map((member) => (
                  <Group key={member.id} justify="space-between">
                    <Group gap="sm">
                      <Avatar size={32} radius="xl" color="brand">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                      <Box>
                        <Text size="sm" fw={500}>{member.name}</Text>
                        <Text size="xs" c="dimmed">{member.email}</Text>
                      </Box>
                    </Group>
                    <Badge
                      variant="light"
                      size="sm"
                      color={member.role === 'admin' ? 'red' : member.role === 'user' ? 'blue' : 'gray'}
                    >
                      {member.role}
                    </Badge>
                  </Group>
                ))}
              </Stack>
            </Paper>

            <Paper p="lg" radius="md" withBorder>
              <Text fw={600} mb="md">SSO Configuration</Text>
              <Stack gap="md">
                <Group justify="space-between">
                  <Group gap="sm">
                    <ThemeIcon variant="light" color="blue"><IconBuildingBank size={18} /></ThemeIcon>
                    <Box>
                      <Text size="sm" fw={500}>Microsoft SSO</Text>
                      <Text size="xs" c="dimmed">Azure AD integration</Text>
                    </Box>
                  </Group>
                  <Switch checked={mockOrg.settings.ssoProvider === 'microsoft'} />
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Group gap="sm">
                    <ThemeIcon variant="light" color="red"><IconKey size={18} /></ThemeIcon>
                    <Box>
                      <Text size="sm" fw={500}>Google SSO</Text>
                      <Text size="xs" c="dimmed">Google Workspace integration</Text>
                    </Box>
                  </Group>
                  <Switch checked={mockOrg.settings.ssoProvider === 'google'} />
                </Group>
              </Stack>
            </Paper>

            <Paper p="lg" radius="md" withBorder>
              <Text fw={600} mb="md">Deployment Info</Text>
              <Stack gap="sm">
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Mode</Text>
                  <Badge variant="light" color="brand">Cloud SaaS</Badge>
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Region</Text>
                  <Text size="sm" fw={500}>US-East-1</Text>
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">Version</Text>
                  <Text size="sm" fw={500}>v1.4.2</Text>
                </Group>
                <Divider />
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">K8s Ready</Text>
                  <Badge variant="light" color="green" size="sm">Yes</Badge>
                </Group>
              </Stack>
            </Paper>
          </SimpleGrid>
        </Tabs.Panel>

        {/* ── LLM Configuration ── */}
        <Tabs.Panel value="llm" pt="md">
          <Stack gap="md">
            <Text size="sm" c="dimmed">
              Configure LLM providers for your organization. Agents can use the default provider or override at the agent level.
            </Text>
            <SimpleGrid cols={{ base: 1, sm: 2 }}>
              {mockLlmProviders.map((provider) => (
                <Card key={provider.id} padding="lg" radius="md" withBorder>
                  <Group justify="space-between" mb="md">
                    <Group gap="sm">
                      <ThemeIcon
                        size={40}
                        radius="md"
                        variant="light"
                        color={provider.isDefault ? 'brand' : 'gray'}
                      >
                        <IconCloud size={22} />
                      </ThemeIcon>
                      <Box>
                        <Group gap="xs">
                          <Text fw={700}>{provider.name}</Text>
                          {provider.isDefault && <Badge size="xs" color="brand">Default</Badge>}
                        </Group>
                        <Text size="xs" c="dimmed">{provider.provider}</Text>
                      </Box>
                    </Group>
                    <Badge
                      variant="light"
                      color={provider.apiKeyConfigured ? 'green' : 'red'}
                      size="sm"
                    >
                      {provider.apiKeyConfigured ? 'Configured' : 'Not Configured'}
                    </Badge>
                  </Group>

                  <Text size="xs" fw={600} c="dimmed" mb="xs">Available Models</Text>
                  <Stack gap={6}>
                    {provider.models.map((model) => (
                      <Group key={model.id} justify="space-between" p="xs"
                        style={{ borderRadius: 8, background: 'var(--mantine-color-default-hover)' }}>
                        <Box>
                          <Text size="sm" fw={500}>{model.name}</Text>
                          <Text size="xs" c="dimmed">{model.contextWindow.toLocaleString()} ctx</Text>
                        </Box>
                        <Text size="xs" c="dimmed">${model.costPer1kTokens}/1k</Text>
                      </Group>
                    ))}
                  </Stack>

                  <Group mt="md" gap="xs">
                    <Button variant="light" size="xs" fullWidth leftSection={<IconSettings size={14} />}>
                      Configure
                    </Button>
                    {!provider.isDefault && (
                      <Button variant="subtle" size="xs" fullWidth>Set as Default</Button>
                    )}
                  </Group>
                </Card>
              ))}
            </SimpleGrid>
          </Stack>
        </Tabs.Panel>

        {/* ── Import Agents ── */}
        <Tabs.Panel value="import" pt="md">
          <SimpleGrid cols={{ base: 1, md: 3 }}>
            <Card padding="xl" radius="md" withBorder ta="center">
              <ThemeIcon size={60} radius="xl" variant="light" color="brand" mx="auto" mb="md">
                <IconApi size={30} />
              </ThemeIcon>
              <Text fw={700} mb="xs">From Flowise</Text>
              <Text size="sm" c="dimmed" mb="md">
                Import agents built with Flowise visual builder. Connects to your Flowise instance.
              </Text>
              <Button variant="light" fullWidth leftSection={<IconUpload size={16} />}>
                Connect Flowise
              </Button>
            </Card>

            <Card padding="xl" radius="md" withBorder ta="center">
              <ThemeIcon size={60} radius="xl" variant="light" color="violet" mx="auto" mb="md">
                <IconCloud size={30} />
              </ThemeIcon>
              <Text fw={700} mb="xs">External API</Text>
              <Text size="sm" c="dimmed" mb="md">
                Register an external API endpoint as an agent. Requires OpenAPI spec or manual config.
              </Text>
              <Button variant="light" color="violet" fullWidth leftSection={<IconPlus size={16} />}>
                Register API Agent
              </Button>
            </Card>

            <Card padding="xl" radius="md" withBorder ta="center">
              <ThemeIcon size={60} radius="xl" variant="light" color="teal" mx="auto" mb="md">
                <IconUpload size={30} />
              </ThemeIcon>
              <Text fw={700} mb="xs">Embedded App</Text>
              <Text size="sm" c="dimmed" mb="md">
                Upload a containerized agent app. Supports Docker images and Kubernetes manifests.
              </Text>
              <Button variant="light" color="teal" fullWidth leftSection={<IconUpload size={16} />}>
                Upload Agent
              </Button>
            </Card>
          </SimpleGrid>
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
