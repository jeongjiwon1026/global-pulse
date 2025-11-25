import { Canvas } from "@react-three/fiber";
import { Earth } from "./components/earth";
import "./App.css"; // css에서 body, html height: 100% 설정 필수

function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#000" }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <Earth />
      </Canvas>
    </div>
  );
}

export default App;