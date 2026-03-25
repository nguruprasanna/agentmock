import {
  Paper, Title, Text, TextInput, PasswordInput, Button, Group, Divider,
  Stack, Center, Box, ThemeIcon, Anchor, Checkbox, Container,
} from '@mantine/core';
import {
  IconTopologyStarRing3, IconBrandGoogle, IconBrandWindows,
  IconMail, IconLock,
} from '@tabler/icons-react';

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <Box
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a1628 0%, #1a2744 40%, #2d1b4e 70%, #1a0a2e 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      {/* Background decoration */}
      <Box
        style={{
          position: 'fixed', top: '10%', left: '5%', width: 300, height: 300,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,175,255,0.1), transparent)',
          filter: 'blur(60px)',
        }}
      />
      <Box
        style={{
          position: 'fixed', bottom: '10%', right: '10%', width: 400, height: 400,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(147,51,234,0.1), transparent)',
          filter: 'blur(80px)',
        }}
      />

      <Container size={420} style={{ position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <Center mb="xl">
          <Group gap={10}>
            <ThemeIcon
              size={48}
              radius="md"
              variant="gradient"
              gradient={{ from: '#00afff', to: '#9333ea', deg: 135 }}
            >
              <IconTopologyStarRing3 size={28} color="white" />
            </ThemeIcon>
            <Box>
              <Text size="xl" fw={800} c="white" lh={1.1}>
                Agent<span style={{ color: '#00afff' }}>Lync</span>
              </Text>
              <Text size="xs" c="dimmed">AI Agent Marketplace & Execution Platform</Text>
            </Box>
          </Group>
        </Center>

        <Paper radius="lg" p="xl" shadow="xl" style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)' }}>
          <Title order={3} ta="center" mb={4}>Welcome back</Title>
          <Text c="dimmed" size="sm" ta="center" mb="lg">
            Sign in to access your agents and workflows
          </Text>

          {/* SSO Buttons */}
          <Stack gap="sm" mb="md">
            <Button
              variant="default"
              size="md"
              leftSection={<IconBrandWindows size={20} color="#00a4ef" />}
              fullWidth
              onClick={onLogin}
              styles={{ root: { fontWeight: 500 } }}
            >
              Continue with Microsoft
            </Button>
            <Button
              variant="default"
              size="md"
              leftSection={<IconBrandGoogle size={20} />}
              fullWidth
              onClick={onLogin}
              styles={{ root: { fontWeight: 500 } }}
            >
              Continue with Google
            </Button>
          </Stack>

          <Divider label="Or continue with email" labelPosition="center" my="md" />

          {/* Email Login */}
          <Stack gap="sm">
            <TextInput
              label="Email"
              placeholder="you@organization.com"
              leftSection={<IconMail size={16} />}
              size="md"
            />
            <PasswordInput
              label="Password"
              placeholder="Your password"
              leftSection={<IconLock size={16} />}
              size="md"
            />

            <Group justify="space-between" mt={4}>
              <Checkbox label="Remember me" size="xs" />
              <Anchor size="xs" c="brand">Forgot password?</Anchor>
            </Group>

            <Button
              fullWidth
              size="md"
              mt="sm"
              variant="gradient"
              gradient={{ from: '#00afff', to: '#9333ea', deg: 135 }}
              onClick={onLogin}
            >
              Sign in
            </Button>
          </Stack>

          <Text ta="center" mt="md" size="xs" c="dimmed">
            Don't have an account?{' '}
            <Anchor size="xs" c="brand" fw={600}>
              Request access
            </Anchor>
          </Text>
        </Paper>

        <Text ta="center" mt="md" size="xs" c="dimmed" opacity={0.5}>
          AgentLync v1.4.2 · Cloud SaaS · Multi-tenant
        </Text>
      </Container>
    </Box>
  );
}
