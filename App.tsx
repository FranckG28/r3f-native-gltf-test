import { useGLTF } from "@react-three/drei/native";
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
      <Canvas style={{ height: 300, width: 300, backgroundColor: "green" }}>
        <ambientLight />
        <Suspense>
          <Model />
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
