import { Badge, Loader } from '@mantine/core';
import type { ExecutionStatus } from '../../types';

const statusConfig: Record<ExecutionStatus, { color: string; label: string }> = {
  pending: { color: 'gray', label: 'Pending' },
  running: { color: 'blue', label: 'Running' },
  completed: { color: 'green', label: 'Completed' },
  failed: { color: 'red', label: 'Failed' },
  cancelled: { color: 'orange', label: 'Cancelled' },
};

export function ExecutionStatusBadge({ status }: { status: ExecutionStatus }) {
  const config = statusConfig[status];
  return (
    <Badge
      variant="light"
      color={config.color}
      size="sm"
      leftSection={status === 'running' ? <Loader size={10} color={config.color} /> : undefined}
    >
      {config.label}
    </Badge>
  );
}
