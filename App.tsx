import { OrbitControls, useGLTF } from "@react-three/drei/native";
import { StatusBar } from "expo-status-bar";
import { FC, Suspense } from "react";
import { StyleSheet, View } from "react-native";
import modelPath from "./assets/Box.glb";
import { Canvas } from "@react-three/fiber/native";

const Model: FC = (props) => {
  const gltf = useGLTF(modelPath);
  return <primitive {...props} object={gltf.scene} />;
};

export default function App() {
  return (
    <View style={styles.container}>
      <Canvas style={{ width: 300, backgroundColor: "gray" }}>
        <ambientLight />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Suspense>
          <Model />
          <OrbitControls />
        </Suspense>
      </Canvas>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
