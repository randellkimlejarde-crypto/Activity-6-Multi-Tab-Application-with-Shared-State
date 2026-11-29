import { View, Text, Button, StyleSheet } from 'react-native';
import { useCart } from './CartContext';

export default function CartTab() {
  const { cart, removeFromCart, isSaving } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Your Cart</Text>
      
      {isSaving && <Text style={styles.saving}>Updating...</Text>}

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty 😔</Text>
      ) : (
        cart.map((item) => (
          <View key={item.id} style={styles.item}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemPrice}>₱{item.price}</Text>
            <Button 
              title="Remove" 
              color="#e74c3c"
              onPress={() => removeFromCart(item.id)}
              disabled={isSaving}
            />
          </View>
        ))
      )}
      
      <Text style={styles.total}>Total Items: {cart.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  saving: { textAlign: 'center', color: '#e67e22', marginBottom: 15, fontSize: 16 },
  empty: { textAlign: 'center', fontSize: 18, color: '#999', marginTop: 50 },
  item: { padding: 15, marginBottom: 10, backgroundColor: '#f5f5f5', borderRadius: 8 },
  itemName: { fontSize: 18, fontWeight: '600' },
  itemPrice: { fontSize: 16, color: '#666', marginBottom: 8 },
  total: { marginTop: 20, fontSize: 18, fontWeight: 'bold', textAlign: 'right' },
});
