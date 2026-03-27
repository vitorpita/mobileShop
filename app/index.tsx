import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useCart } from '../context/CartContext';
import { produtos } from '../data/produtos';

export default function Index() {
  const router = useRouter();
  const { carrinho, total, removeFromCart } = useCart();

  const scrollRef = useRef<ScrollView>(null);

  return (
    <ScrollView ref={scrollRef} style={styles.container}>
      <Text style={styles.titulo}>Loja de Produtos</Text>

      <Text style={styles.secao}>Produtos Disponíveis</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`../produto/${item.id}` as any)}
          >
            <Text style={styles.produtoNome}>{item.nome}</Text>
            <Text style={styles.produtoPreco}>R$ {item.preco.toFixed(2)}</Text>
            <Text style={styles.verDetalhes}>Ver detalhes →</Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.secao}>Carrinho</Text>
      {carrinho.length === 0 ? (
        <Text style={styles.vazio}>Carrinho vazio</Text>
      ) : (
        <>
          {carrinho.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <View>
                <Text style={styles.cartNome}>{item.nome}</Text>
                <Text style={styles.cartInfo}>
                  {item.quantidade}x · R$ {item.preco.toFixed(2)}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => removeFromCart(item.id)}
                style={styles.btnRemover}
              >
                <Text style={styles.btnRemoverText}>Remover</Text>
              </TouchableOpacity>
            </View>
          ))}

          <View style={styles.totalBox}>
            <Text style={styles.totalLabel}>Total do Carrinho</Text>
            <Text style={styles.totalValor}>R$ {total.toFixed(2)}</Text>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
    padding: 16,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#e0e0ff',
    marginBottom: 20,
    marginTop: 8,
  },
  secao: {
    fontSize: 18,
    fontWeight: '600',
    color: '#a0a0d0',
    marginTop: 16,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#1a1a3e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#6c63ff',
  },
  produtoNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e0e0ff',
  },
  produtoPreco: {
    fontSize: 16,
    color: '#a0f0a0',
    marginTop: 4,
  },
  verDetalhes: {
    fontSize: 13,
    color: '#6c63ff',
    marginTop: 8,
  },
  vazio: {
    color: '#606080',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a3e',
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
  },
  cartNome: {
    color: '#e0e0ff',
    fontSize: 16,
    fontWeight: '600',
  },
  cartInfo: {
    color: '#a0a0d0',
    fontSize: 13,
    marginTop: 2,
  },
  btnRemover: {
    backgroundColor: '#3e1a1a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  btnRemoverText: {
    color: '#ff6b6b',
    fontSize: 13,
  },
  totalBox: {
    backgroundColor: '#6c63ff',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    marginBottom: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  totalValor: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
});