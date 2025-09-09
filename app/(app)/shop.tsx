import { Tabs } from 'expo-router';

export default function ShopScreen() {
  return (
    <Tabs>
      <Tabs.Screen
        name="itemProducts"
        options={{
          title: 'PRODUCTOS',

        }}
      />
      <Tabs.Screen
        name="resumen"
        options={{
          title: 'RESUMEN',

        }}
      />
    </Tabs>
  );
}
