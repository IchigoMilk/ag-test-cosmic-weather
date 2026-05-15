import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { mockFlares } from '../data/mockData';
import { Box, Flex } from '../../styled-system/jsx';
import { css } from '../../styled-system/css';

export const SolarFlareChart = () => {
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
          <p className={css({ textStyle: "sd.system.typography.headline.small_expanded", margin: 0 })}>X-ray Flux (Solar Flares)</p>
          <p className={css({ textStyle: "sd.system.typography.body.medium_expanded", color: "sd.system.color.component.onSurfaceVariant", margin: 0 })}>
            GOES-16 0.1-0.8 nm
          </p>
        </Box>
        <Box flex="1" w="100%" minH={0}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockFlares} margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorFlux" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--sd-system-color-impression-primary)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--sd-system-color-impression-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--sd-system-color-component-outlineVariant)" />
              <XAxis dataKey="time" stroke="var(--sd-system-color-component-onSurfaceVariant)" />
              <YAxis 
                scale="log" 
                domain={[1e-9, 1e-3]} 
                tickFormatter={(val) => val.toExponential()}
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
              <ReferenceLine y={1e-4} label="X-Class" stroke="var(--sd-system-color-impression-error)" strokeDasharray="3 3" />
              <ReferenceLine y={1e-5} label="M-Class" stroke="var(--sd-system-color-impression-warning)" strokeDasharray="3 3" />
              <Area 
                type="monotone" 
                dataKey="flux" 
                stroke="var(--sd-system-color-impression-primary)" 
                fillOpacity={1} 
                fill="url(#colorFlux)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Flex>
    </Box>
  );
};
