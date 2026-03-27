import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../context/CartContext';
import { produtos } from '../../data/produtos';

export default function ProdutoDetalhe() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();

    const { addToCart, total } = useCart();

    const jaAdicionou = useRef(false);

    const produto = produtos.find((p) => p.id === id);

    if (!produto) {
        return (
            <View style={styles.container}>
                <Text style={styles.texto}>Produto não encontrado.</Text>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.link}>Voltar</Text>
                </TouchableOpacity>
            </View>
        );
    }

    function handleAddToCart() {
        if (jaAdicionou.current) return;
        jaAdicionou.current = true;

        addToCart(produto!);
        alert(`${produto!.nome} adicionado ao carrinho!`);

        setTimeout(() => {
            jaAdicionou.current = false;
        }, 1000);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.nome}>{produto.nome}</Text>
            <Text style={styles.preco}>R$ {produto.preco.toFixed(2)}</Text>

            <Text style={styles.total}>Total no carrinho: R$ {total.toFixed(2)}</Text>

            <TouchableOpacity style={styles.botao} onPress={handleAddToCart}>
                <Text style={styles.botaoTexto}>Adicionar ao Carrinho</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.link}>Voltar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        backgroundColor: '#fff',
    },
    nome: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    preco: {
        fontSize: 22,
        color: '#2e7d32',
        marginBottom: 16,
    },
    total: {
        fontSize: 16,
        color: '#555',
        marginBottom: 24,
    },
    texto: {
        fontSize: 18,
        marginBottom: 12,
    },
    botao: {
        backgroundColor: '#3f51b5',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    botaoTexto: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    link: {
        color: '#3f51b5',
        fontSize: 16,
        marginTop: 8,
    },
});