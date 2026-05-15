import { Box, Flex } from '../../styled-system/jsx';
import { css } from '../../styled-system/css';
import { Badge } from '@serendie/ui';
import { mockFlares, mockProtons } from '../data/mockData';

export const StatusIndicator = () => {
  // Determine current status based on latest data
  const latestFlare = mockFlares[mockFlares.length - 1];
  const latestProton = mockProtons[mockProtons.length - 1];

  let overallStatus = 'Normal';
  let badgeColor: 'green' | 'red' | 'yellow' = 'green';
  let description = 'Space weather is relatively calm.';

  if (latestFlare.class === 'X' || latestProton.flux > 100) {
    overallStatus = 'Storm';
    badgeColor = 'red';
    description = 'Major space weather event in progress. Strong radiation levels detected.';
  } else if (latestFlare.class === 'M' || latestProton.flux > 10) {
    overallStatus = 'Active';
    badgeColor = 'yellow';
    description = 'Elevated space weather activity. Minor to moderate radiation levels.';
  }

  return (
    <Box 
      bg="sd.system.color.component.surfaceContainer" 
      p="sd.system.dimension.spacing.large" 
      borderRadius="sd.system.dimension.radius.large"
      mb="sd.system.dimension.spacing.large"
    >
      <Flex justify="space-between" align="center" wrap="wrap" gap="sd.system.dimension.spacing.medium">
        <Box>
          <p className={css({ textStyle: "sd.system.typography.headline.medium_expanded", marginBottom: "sd.system.dimension.spacing.small", margin: 0 })}>
            Current Space Weather Status
          </p>
          <p className={css({ textStyle: "sd.system.typography.body.large_expanded", color: "sd.system.color.component.onSurfaceVariant", margin: 0 })}>
            {description}
          </p>
        </Box>
        <Flex gap="sd.system.dimension.spacing.medium">
          <Box textAlign="center">
            <p className={css({ textStyle: "sd.system.typography.body.small_expanded", color: "sd.system.color.component.onSurfaceVariant", marginBottom: "sd.system.dimension.spacing.extraSmall", margin: 0 })}>
              Solar Flare
            </p>
            <Badge styleColor={latestFlare.class === 'X' ? 'red' : latestFlare.class === 'M' ? 'yellow' : 'green'}>
              {latestFlare.class}-Class
            </Badge>
          </Box>
          <Box textAlign="center">
            <p className={css({ textStyle: "sd.system.typography.body.small_expanded", color: "sd.system.color.component.onSurfaceVariant", marginBottom: "sd.system.dimension.spacing.extraSmall", margin: 0 })}>
              Proton Flux
            </p>
            <Badge styleColor={latestProton.flux > 100 ? 'red' : latestProton.flux > 10 ? 'yellow' : 'green'}>
              {latestProton.flux > 10 ? 'Elevated' : 'Normal'}
            </Badge>
          </Box>
          <Box textAlign="center">
            <p className={css({ textStyle: "sd.system.typography.body.small_expanded", color: "sd.system.color.component.onSurfaceVariant", marginBottom: "sd.system.dimension.spacing.extraSmall", margin: 0 })}>
              Overall
            </p>
            <Badge styleColor={badgeColor}>
              {overallStatus}
            </Badge>
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
};
