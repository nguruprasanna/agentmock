import { useState } from 'react';
import {
  AppShell, Burger, Group, Text, NavLink, Avatar, Badge, Menu, UnstyledButton,
  ActionIcon, useMantineColorScheme, Divider, Box, Stack, ThemeIcon,
} from '@mantine/core';
import {
  IconDashboard, IconRobot, IconShoppingCart, IconTopologyStarRing3,
  IconCoins, IconSettings, IconLogout, IconSun, IconMoon,
  IconBuildingBank, IconChevronDown, IconBell, IconSearch,
} from '@tabler/icons-react';
import { mockOrg } from '../../data/mock';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: IconDashboard, path: '/' },
  { label: 'Marketplace', icon: IconShoppingCart, path: '/marketplace' },
  { label: 'My Agents', icon: IconRobot, path: '/agents' },
  { label: 'Workflows', icon: IconTopologyStarRing3, path: '/workflows' },
  { label: 'Token Usage', icon: IconCoins, path: '/tokens' },
  { label: 'Admin', icon: IconSettings, path: '/admin' },
];

interface AppLayoutProps {
  children: React.ReactNode;
  activePage: string;
  onNavigate: (path: string) => void;
}

export function AppLayout({ children, activePage, onNavigate }: AppLayoutProps) {
  const [opened, setOpened] = useState(false);
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 260, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      {/* ── Header ── */}
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={() => setOpened(!opened)} hiddenFrom="sm" size="sm" />
            <Group gap={8}>
              <ThemeIcon size={36} radius="md" variant="gradient" gradient={{ from: 'brand.5', to: 'accent.5', deg: 135 }}>
                <IconTopologyStarRing3 size={22} />
              </ThemeIcon>
              <Text size="xl" fw={800} style={{ letterSpacing: '-0.5px' }}>
                Agent<span style={{ color: 'var(--mantine-color-brand-5)' }}>Lync</span>
              </Text>
            </Group>
          </Group>

          <Group gap="sm">
            <ActionIcon variant="subtle" size="lg" radius="md">
              <IconSearch size={20} />
            </ActionIcon>
            <ActionIcon variant="subtle" size="lg" radius="md" pos="relative">
              <IconBell size={20} />
              <Badge size="xs" circle color="red" style={{ position: 'absolute', top: 4, right: 4 }}>3</Badge>
            </ActionIcon>
            <ActionIcon
              variant="subtle"
              size="lg"
              radius="md"
              onClick={() => toggleColorScheme()}
            >
              {colorScheme === 'dark' ? <IconSun size={20} /> : <IconMoon size={20} />}
            </ActionIcon>

            <Menu shadow="md" width={200} position="bottom-end">
              <Menu.Target>
                <UnstyledButton>
                  <Group gap={8}>
                    <Avatar size={32} radius="xl" color="brand">SC</Avatar>
                    <Box visibleFrom="sm">
                      <Text size="sm" fw={500} lh={1.2}>Sarah Chen</Text>
                      <Text size="xs" c="dimmed" lh={1.2}>Admin</Text>
                    </Box>
                    <IconChevronDown size={14} />
                  </Group>
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Label>Account</Menu.Label>
                <Menu.Item leftSection={<IconSettings size={14} />}>Settings</Menu.Item>
                <Menu.Divider />
                <Menu.Item color="red" leftSection={<IconLogout size={14} />}>Logout</Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>

      {/* ── Navbar ── */}
      <AppShell.Navbar p="sm">
        <AppShell.Section>
          <Group p="xs" gap="sm" style={{ borderRadius: 'var(--mantine-radius-md)', background: 'var(--mantine-color-default-hover)' }}>
            <Avatar size={36} radius="md" color="brand">
              <IconBuildingBank size={20} />
            </Avatar>
            <Box>
              <Text size="sm" fw={600} lh={1.2}>{mockOrg.name}</Text>
              <Badge size="xs" variant="light" color="brand" mt={2}>{mockOrg.plan}</Badge>
            </Box>
          </Group>
        </AppShell.Section>

        <Divider my="sm" />

        <AppShell.Section grow>
          <Stack gap={4}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                label={item.label}
                leftSection={<item.icon size={20} />}
                active={activePage === item.path}
                onClick={() => {
                  onNavigate(item.path);
                  setOpened(false);
                }}
                variant="light"
                style={{ borderRadius: 'var(--mantine-radius-md)' }}
              />
            ))}
          </Stack>
        </AppShell.Section>

        <AppShell.Section>
          <Divider my="sm" />
          <Group justify="space-between" p="xs">
            <Box>
              <Text size="xs" c="dimmed">Token Balance</Text>
              <Text size="lg" fw={700} c="brand">
                {mockOrg.tokenBalance.toLocaleString()}
              </Text>
            </Box>
            <Badge variant="light" color="green" size="sm">Active</Badge>
          </Group>
        </AppShell.Section>
      </AppShell.Navbar>

      {/* ── Main Content ── */}
      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
