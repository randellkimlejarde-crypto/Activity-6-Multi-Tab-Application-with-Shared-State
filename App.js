import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CartProvider } from './CartContext';
import ShopTab from './ShopTab';
import CartTab from './CartTab';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#2ecc71',
            tabBarInactiveTintColor: '#888',
            headerStyle: { backgroundColor: '#2ecc71' },
            headerTintColor: '#fff',
          }}
        >
          <Tab.Screen 
            name="Shop" 
            component={ShopTab} 
            options={{ tabBarLabel: 'Shop' }}
          />
          <Tab.Screen 
            name="Cart" 
            component={CartTab} 
            options={{ tabBarLabel: 'Cart' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
