import { Paper, Group, Stack, Text, ThemeIcon, Box } from '@mantine/core';
import type { TablerIcon } from '@tabler/icons-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: TablerIcon;
  color: string;
  trend?: { value: number; label: string };
}

export function StatCard({ title, value, subtitle, icon: Icon, color, trend }: StatCardProps) {
  return (
    <Paper p="lg" radius="md" shadow="sm" withBorder>
      <Group justify="space-between" align="flex-start">
        <Stack gap={4}>
          <Text size="xs" tt="uppercase" fw={600} c="dimmed">{title}</Text>
          <Text size="xl" fw={800}>{typeof value === 'number' ? value.toLocaleString() : value}</Text>
          {subtitle && <Text size="xs" c="dimmed">{subtitle}</Text>}
          {trend && (
            <Text size="xs" c={trend.value >= 0 ? 'teal' : 'red'} fw={500}>
              {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}% {trend.label}
            </Text>
          )}
        </Stack>
        <ThemeIcon size={48} radius="md" variant="light" color={color}>
          <Icon size={26} />
        </ThemeIcon>
      </Group>
    </Paper>
  );
}
