import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Camera } from 'expo-camera';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useEffect, useState } from 'react';
import { Button } from 'react-native';

export default function App() {
  const [facing, setFacing] = useState('back');
  const [hasPermission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  if (!hasPermission) {
    return  <View />
  }
  if (!hasPermission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center' }}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }
  function toggleCameraFacing() {
    setFacing((facing) => (facing === 'back' ? 'front' : 'back'));
  }

  
  return (
   <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        // TÄMÄ aktivoi viivakoodien luvun:
        onBarcodeScanned={scanned ? undefined : ({ data }) => {
          setScanned(true);
          alert(`Viivakoodi luettu! Data: ${data}`);
        }}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "ean13", "code128"], // Rajaa tyypit nopeuden parantamiseksi
        }}
      />
      
      {scanned && (
        <Button title={'Skannaa uudelleen'} onPress={() => setScanned(false)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});