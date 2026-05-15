export interface SolarFlareData {
  time: string;
  flux: number;
  class: string;
}

export interface ProtonFluxData {
  time: string;
  flux: number;
}

// Generate last 24 hours of mock data
const generateMockData = () => {
  const flares: SolarFlareData[] = [];
  const protons: ProtonFluxData[] = [];
  const now = new Date();
  
  for (let i = 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const timeStr = `${time.getHours().toString().padStart(2, '0')}:00`;
    
    // Simulate background X-ray flux with some random spikes
    let flux = Math.pow(10, -8) + Math.random() * Math.pow(10, -7);
    let flareClass = 'A';
    
    // Create a big spike to simulate an M or X class flare
    if (i === 6) {
      flux = Math.pow(10, -4.5); // M class
      flareClass = 'M';
    } else if (i === 12) {
      flux = Math.pow(10, -3.8); // X class
      flareClass = 'X';
    } else if (flux > Math.pow(10, -6)) {
      flareClass = 'C';
    } else if (flux > Math.pow(10, -7)) {
      flareClass = 'B';
    }

    flares.push({ time: timeStr, flux, class: flareClass });

    // Simulate proton flux (particles / cm^2 s sr)
    // Normally low, spikes after big flares
    let pFlux = 0.1 + Math.random() * 0.5;
    if (i <= 11 && i > 5) {
      pFlux = 10 + Math.random() * 50; // Moderate proton event after X flare
    } else if (i <= 5) {
      pFlux = 100 + Math.random() * 200; // Strong proton event
    }

    protons.push({ time: timeStr, flux: pFlux });
  }

  return { flares, protons };
};

export const { flares: mockFlares, protons: mockProtons } = generateMockData();
