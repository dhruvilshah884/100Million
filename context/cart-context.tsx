"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Product = {
  id: number
  name: string
  price: number
  description: string
  emoji: string
}

type CartContextType = {
  cart: Product[]
  addToCart: (product: Product) => void
  removeFromCart: (id: number) => void
  clearCart: () => void
  budget: number
  initialBudget: number
  setBudget: React.Dispatch<React.SetStateAction<number>>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const initialBudget = 100000000 // $100 million
  const [budget, setBudget] = useState(initialBudget)
  const [cart, setCart] = useState<Product[]>([])

  const addToCart = (product: Product) => {
    // Check if we can afford it
    if (budget >= product.price) {
      setCart([...cart, product])
      setBudget(budget - product.price)
    }
  }

  const removeFromCart = (id: number) => {
    const item = cart.find((product) => product.id === id)
    if (item) {
      setCart(cart.filter((product) => product.id !== id))
      setBudget(budget + item.price)
    }
  }

  const clearCart = () => {
    setCart([])
    setBudget(initialBudget)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        budget,
        initialBudget,
        setBudget,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
