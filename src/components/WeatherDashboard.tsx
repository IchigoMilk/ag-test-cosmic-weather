import { Box, Grid } from '../../styled-system/jsx';
import { StatusIndicator } from './StatusIndicator';
import { SolarFlareChart } from './SolarFlareChart';
import { ProtonEventChart } from './ProtonEventChart';

export const WeatherDashboard = () => {
  return (
    <Box>
      <StatusIndicator />
      <Grid gridTemplateColumns="repeat(auto-fit, minmax(300px, 1fr))" gap="sd.system.dimension.spacing.large">
        <SolarFlareChart />
        <ProtonEventChart />
      </Grid>
    </Box>
  );
};
