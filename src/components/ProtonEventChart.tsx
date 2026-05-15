import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { mockProtons } from '../data/mockData';
import { Box, Flex } from '../../styled-system/jsx';
import { css } from '../../styled-system/css';

export const ProtonEventChart = () => {
  return (
    <Box 
      bg="sd.system.color.component.surface" 
      p="sd.system.dimension.spacing.large" 
      borderRadius="sd.system.dimension.radius.large"
      boxShadow="sd.system.elevation.shadow.level1"
      border="1px solid"
      borderColor="sd.system.color.component.outline"
      h="400px"
      w="100%"
    >
      <Flex direction="column" h="100%">
        <Box mb="sd.system.dimension.spacing.medium">
          <p className={css({ textStyle: "sd.system.typography.headline.small_expanded", margin: 0 })}>Solar Proton Flux</p>
          <p className={css({ textStyle: "sd.system.typography.body.medium_expanded", color: "sd.system.color.component.onSurfaceVariant", margin: 0 })}>
            GOES-16 &gt;= 10 MeV
          </p>
        </Box>
        <Box flex="1" w="100%" minH={0}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockProtons} margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorProtonFlux" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--sd-system-color-impression-secondary)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--sd-system-color-impression-secondary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--sd-system-color-component-outlineVariant)" />
              <XAxis dataKey="time" stroke="var(--sd-system-color-component-onSurfaceVariant)" />
              <YAxis 
                scale="log" 
                domain={[0.1, 1000]} 
                stroke="var(--sd-system-color-component-onSurfaceVariant)"
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--sd-system-color-component-surfaceContainer)',
                  borderColor: 'var(--sd-system-color-component-outline)',
                  color: 'var(--sd-system-color-component-onSurface)'
                }}
                labelStyle={{ color: 'var(--sd-system-color-component-onSurfaceVariant)' }}
              />
              <ReferenceLine y={10} label="S1 (Minor)" stroke="var(--sd-system-color-impression-warning)" strokeDasharray="3 3" />
              <ReferenceLine y={100} label="S2 (Moderate)" stroke="var(--sd-system-color-impression-error)" strokeDasharray="3 3" />
              <Area 
                type="stepAfter" 
                dataKey="flux" 
                stroke="var(--sd-system-color-impression-secondary)" 
                fillOpacity={1} 
                fill="url(#colorProtonFlux)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Flex>
    </Box>
  );
};
