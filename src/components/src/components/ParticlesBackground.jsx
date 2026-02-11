import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function ParticlesBackground() {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1
        },
        background: {
          color: "transparent"
        },
        particles: {
          number: {
            value: 60
          },
          color: {
            value: "#38bdf8"
          },
          links: {
            enable: true,
            color: "#38bdf8",
            distance: 150,
            opacity: 0.2
          },
          move: {
            enable: true,
            speed: 1
          },
          opacity: {
            value: 0.4
          },
          size: {
            value: 2
          }
        }
      }}
    />
  );
}

export default ParticlesBackground;
