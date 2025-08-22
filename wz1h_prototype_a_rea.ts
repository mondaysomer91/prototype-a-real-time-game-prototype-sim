// wz1h_prototype_a_rea.ts

interface GameConfig {
  title: string;
  fps: number;
  resolution: {
    width: number;
    height: number;
  };
  gameLoop: {
    update: (deltaTime: number) => void;
    render: () => void;
  };
}

interface SimulatorConfig {
  simulations: number;
  simulationSpeed: number;
  simulationInterval: number;
}

interface PrototypeConfig {
  game: GameConfig;
  simulator: SimulatorConfig;
}

const config: PrototypeConfig = {
  game: {
    title: 'WZ1H Prototype',
    fps: 60,
    resolution: {
      width: 800,
      height: 600,
    },
    gameLoop: {
      update: (deltaTime: number) => {
        console.log(`Updating game state at ${deltaTime}ms`);
      },
      render: () => {
        console.log('Rendering game scene');
      },
    },
  },
  simulator: {
    simulations: 10,
    simulationSpeed: 1,
    simulationInterval: 1000,
  },
};

export default config;