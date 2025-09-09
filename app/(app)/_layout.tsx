import CustomDrawerContent from '@/components/CustomDrawerContent';
import { Drawer } from 'expo-router/drawer';

export default function AppLayout() {
    return (
        <Drawer
            screenOptions={{
                drawerActiveTintColor: '#0054BC',  // ✅ color de item seleccionado
                drawerInactiveTintColor: '#777',   // ✅ color de los no seleccionados
                drawerLabelStyle: { fontSize: 15 },
                headerStyle: {
                    elevation: 0,
                    shadowOpacity: 0,
                },
            }}
            drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
            <Drawer.Screen name="home" options={{ title: 'Inicio' }} />
            <Drawer.Screen name="products" options={{ title: 'Productos' }} />
            <Drawer.Screen name="shop" options={{ title: 'Carrito' }} />
            <Drawer.Screen name="alerts" options={{ title: 'Alertas' }} />
            <Drawer.Screen name="client" options={{ title: 'Cliente' }} />
            {/* <Drawer.Screen name="home" options={{ title: 'Inicio' }} /> */}

        </Drawer>
    );
}