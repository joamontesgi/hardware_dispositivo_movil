import { View, Text, Pressable } from 'react-native'
import { CameraView, useCameraPermissions } from 'expo-camera'
import { useRef, useState } from 'react'

export default function App() {
  const [permission, requestPermission] = useCameraPermissions()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  function tomarFoto() {
    if (ref.current) {
      ref.current.takePictureAsync()
        .then(function (data) {
          console.log(data)
        })
    }
  }

  if (!permission) return null;
  if (!permission.granted) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Pressable onPress={requestPermission}>
          <Text>Autorizar cámara</Text>
        </Pressable>
      </View>
    );
  }

  return open ? (
    <View style={{ flex: 1 }}>
      <CameraView ref={ref} style={{ flex: 1 }} />
      <View style={{
        position: 'absolute',
        bottom: 0,
        top: 0,
        left: 0,
        right: 0,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <Text>
          <Pressable onPress={tomarFoto}>
            <Text>Tomar foto</Text>
          </Pressable>
        </Text>
        <Text>
          <Pressable onPress={function () {
            setOpen(false)
          }}>
            <Text>Cerrar cámara</Text>
          </Pressable>
        </Text>
      </View>
    </View>
  ) : (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Pressable onPress={function () {
        setOpen(true)
      }}>
        <Text>Abrir cámara</Text>
      </Pressable>
    </View>
  )
}


