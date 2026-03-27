import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type Produto = {
    id: string;
    nome: string;
    preco: number;
};

type CartItem = Produto & { quantidade: number };

type CartContextType = {
    carrinho: CartItem[];
    addToCart: (produto: Produto) => void;
    removeFromCart: (id: string) => void;
    total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [carrinho, setCarrinho] = useState<CartItem[]>([]);

    const addToCart = useCallback((produto: Produto) => {
        setCarrinho((prev) => {
            const existe = prev.find((item) => item.id === produto.id);
            if (existe) {
                return prev.map((item) =>
                    item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
                );
            }
            return [...prev, { ...produto, quantidade: 1 }];
        });
    }, []);

    const removeFromCart = useCallback((id: string) => {
        setCarrinho((prev) => prev.filter((item) => item.id !== id));
    }, []);

    const total = useMemo(
        () => carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0), [carrinho]
    );

    return (
        <CartContext.Provider value={{ carrinho, addToCart, removeFromCart, total }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart deve ser usado dentro de CartProvider');
    return context;
}