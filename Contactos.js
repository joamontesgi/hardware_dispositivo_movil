import { Pressable, Text, View } from 'react-native';
import { useState } from 'react';
import * as Contacts from 'expo-contacts';

export default function Contactos() {
    const [open, setOpen] = useState(false);
    const [lista, setLista] = useState([]);

    async function cargarContactos() {
        const { status } = await Contacts.requestPermissionsAsync();
        if (status === 'granted') {
            const { data } = await Contacts.getContactsAsync({
                fields: [Contacts.Fields.PhoneNumbers],
            });
            setLista(data);
            setOpen(true);
        }
    }

    return open ? (
        <View style={{ flex: 1, padding: 20 }}>
            {lista.slice(0, 5).map((c, i) => (
                <Text key={i}>{c.name}</Text>
            ))}

            <Pressable onPress={() => setOpen(false)}>
                <Text>Cerrar</Text>
            </Pressable>
        </View>
    ) : (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Pressable onPress={cargarContactos}>
                <Text>Ver contactos</Text>
            </Pressable>
        </View>
    );
}