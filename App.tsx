import { StatusBar } from "expo-status-bar";
import { FC, Suspense } from "react";
import { StyleSheet, View } from "react-native";
import { Canvas } from "@react-three/fiber/native";
import { Environment } from "@react-three/drei/native";

export default function App() {
  return (
    <View style={styles.container}>
      <Canvas style={{ height: 300, width: 300, backgroundColor: "green" }}>
        <ambientLight />
        <Suspense>
          <mesh>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="orange" />
          </mesh>
        </Suspense>
        <Environment preset="city" />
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
