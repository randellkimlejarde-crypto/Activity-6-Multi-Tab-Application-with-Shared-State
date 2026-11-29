import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useCart } from './CartContext';

const products = [
  { name: 'Notebook', price: 50 },
  { name: 'Pen', price: 15 },
  { name: 'Highlighter', price: 35 },
];

export default function ShopTab() {
  const { addToCart, isSaving } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Shop</Text>
      
      {isSaving && <Text style={styles.saving}>Saving...</Text>}

      {products.map((item, index) => (
        <View key={index} style={styles.item}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemPrice}>₱{item.price}</Text>
          <Button 
            title="Add to Cart" 
            onPress={() => addToCart(item)}
            disabled={isSaving}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  saving: { textAlign: 'center', color: '#2ecc71', marginBottom: 15, fontSize: 16 },
  item: { padding: 15, marginBottom: 10, backgroundColor: '#f5f5f5', borderRadius: 8 },
  itemName: { fontSize: 18, fontWeight: '600' },
  itemPrice: { fontSize: 16, color: '#666', marginBottom: 8 },
});
