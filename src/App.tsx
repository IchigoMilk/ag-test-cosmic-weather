import { Box, Flex, Container } from '../styled-system/jsx';
import { css } from '../styled-system/css';
import { SerendieSymbolActivity } from '@serendie/symbols';
import { WeatherDashboard } from './components/WeatherDashboard';

function App() {
  return (
    <Box minH="100vh" bg="sd.system.color.component.surface">
      {/* Header */}
      <Box 
        as="header" 
        bg="sd.system.color.component.surfaceContainerHighest" 
        py="sd.system.dimension.spacing.medium"
        px="sd.system.dimension.spacing.large"
        borderBottom="1px solid"
        borderColor="sd.system.color.component.outlineVariant"
      >
        <Flex align="center" gap="sd.system.dimension.spacing.small">
          <SerendieSymbolActivity width="2rem" height="2rem" color="var(--sd-system-color-impression-primary)" />
          <h1 className={css({ textStyle: "sd.system.typography.headline.medium_expanded", color: "sd.system.color.component.onSurface", margin: 0 })}>
            Cosmic Weather Service
          </h1>
        </Flex>
      </Box>

      {/* Main Content */}
      <Box as="main" py="sd.system.dimension.spacing.extraLarge">
        <Container maxW="7xl">
          <WeatherDashboard />
        </Container>
      </Box>
    </Box>
  );
}

export default App;
