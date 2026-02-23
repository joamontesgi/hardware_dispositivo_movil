import { Pressable, Text, View } from 'react-native';
import { useState } from 'react';
import * as Location from 'expo-location';

export default function Ubicacion() {
    const [open, setOpen] = useState(false);
    const [ubicacion, setUbicacion] = useState(null);
    function obtenerUbicacion() {
        // requestForegroundPermissionsAsync es una función que pide el permiso para acceder al track
        // Puede ser granted o denied, dependiendo de lo que el usuario elija
        Location.requestForegroundPermissionsAsync()
            .then(function (res) {
                if (res.status === 'granted') {
                    // getCurrentPositionAsync es una función que obtiene la ubicación actual del dispositivo
                    Location.getCurrentPositionAsync()
                        .then(function (location) {
                            setUbicacion(location.coords);
                            setOpen(true);
                        });
                }
            });
    }

    return open ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            {ubicacion && (
                <>
                    <Text>Latitud: {ubicacion.latitude}</Text>
                    <Text>Longitud: {ubicacion.longitude}</Text>
                </>
            )}
            <Pressable onPress={function () {
                setOpen(false);
                setUbicacion(null);
            }}>
                <Text>Cerrar</Text>
            </Pressable>
        </View>
    ) : (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Pressable onPress={obtenerUbicacion}>
                <Text>Obtener ubicación</Text>
            </Pressable>
        </View>

    );
}