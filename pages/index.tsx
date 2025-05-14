"use client"

import { useState, useEffect } from "react"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import confetti from "canvas-confetti"
import Link from "next/link"

const funnyProducts:any = [
  { id: 1, name: "T-Rex", price: 25000000, emoji: "🦖" },
  { id: 2, name: "Pet Rock with Attitude", price: 15000000, emoji: "🪨" },
  { id: 3, name: "Personal Island", price: 45000000, emoji: "🏝️" },
  { id: 4, name: "Toilet That Sings", price: 30000000, emoji: "🎤🚽" },
  { id: 5, name: "Time Machine (Only Goes to Mondays)", price: 99000000, emoji: "🕰️" },
  { id: 6, name: "Invisibility Cloak (Only Works When Nobody's Looking)", price: 87000000, emoji: "🧥" },
  { id: 7, name: "NFT of a Potato", price: 49000000, emoji: "🥔" },
  { id: 8, name: "Personal Clown (Follows You Everywhere)", price: 17000000, emoji: "🤡" },
  { id: 9, name: "Clone Army", price: 98000000, emoji: "🧬" },
  { id: 10, name: "Air from Mars", price: 45000000, emoji: "🪐🌬️" },
]

const mockLeaderboard = [
  { name: "Mr. Monopoly", spent: 98000000 },
  { name: "Daddy Warbucks", spent: 87000000 },
  { name: "Snoop Cash", spent: 76000000 },
]

export default function HomePage() {
  const { addToCart, budget, setBudget } = useCart()
  const [randomProduct, setRandomProduct] = useState(null) as any
  const [spotlightProduct, setSpotlightProduct] = useState(null) as any

  useEffect(() => {
    setSpotlightProduct(funnyProducts[Math.floor(Math.random() * funnyProducts.length)])
  }, [])

  const handleAddToCart = (product:any) => {
    addToCart(product)

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
    //   emojis: ["💰", "💸", product.emoji],
    })
  }

  const getRandomProduct = () => {
    const random = funnyProducts[Math.floor(Math.random() * funnyProducts.length)]
    setRandomProduct(random)
  }

  const handleGetRicher = () => {
    setBudget((prev) => prev + 100000000)
    confetti({
      particleCount: 300,
      spread: 160,
      origin: { y: 0.3 },
    //   emojis: ["🤑", "💸", "🔥"],
    })
    alert("💰 You magically got richer! (Shh... don't tell anyone!)")
  }

  return (
    <div className="min-h-screen bg-yellow-50 px-4 py-10">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl font-black text-purple-800 mb-4">$100M Joke Store 🤪</h1>
        <p className="text-lg text-gray-700 mb-6">Spend your fake money on stuff nobody should ever buy. Ever.</p>

        <div className="mb-6">
          <Button onClick={getRandomProduct}>🎲 Random Product</Button>
          <Button onClick={handleGetRicher} className="ml-4 bg-green-500 hover:bg-green-600">
            💸 Get Richer
          </Button>
        </div>

        {randomProduct && (
          <div className="mb-8 p-4 bg-white shadow-md rounded animate-pulse">
            <p className="text-2xl">
              {randomProduct.emoji} <strong>{randomProduct.name}</strong> - ${randomProduct.price.toLocaleString()}
            </p>
            <Button className="mt-3" onClick={() => handleAddToCart(randomProduct)}>Add to Cart</Button>
          </div>
        )}

        {/* 🔦 Ridiculous Spotlight Product */}
        {spotlightProduct && (
          <div className="mb-12 p-6 bg-pink-100 border-2 border-pink-300 rounded-lg shadow animate-bounce">
            <h2 className="text-xl font-bold text-pink-700 mb-2">🔥 Ridiculous Product of the Day 🔥</h2>
            <p className="text-lg">
              {spotlightProduct.emoji} {spotlightProduct.name} — ${spotlightProduct.price.toLocaleString()}
            </p>
            <Button className="mt-3" onClick={() => handleAddToCart(spotlightProduct)}>Why Not? Buy It!</Button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {funnyProducts.map((product:any) => (
            <div key={product.id} className="bg-white rounded shadow-md p-4 flex flex-col justify-between hover:scale-105 transition">
              <div>
                <p className="text-4xl">{product.emoji}</p>
                <h3 className="text-lg font-bold">{product.name}</h3>
                <p className="text-gray-600">{`$${product.price.toLocaleString()}`}</p>
              </div>
              <Button
                className="mt-4"
                onClick={() => handleAddToCart(product)}
                disabled={budget < product.price}
              >
                Add to Cart
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-purple-700 mb-4">💸 Most Spenders</h2>
          <div className="bg-white shadow-lg rounded-lg p-4 max-w-md mx-auto">
            {mockLeaderboard.map((entry, index) => (
              <div key={index} className="flex justify-between py-2 border-b last:border-none">
                <span>{entry.name}</span>
                <span className="font-semibold text-green-600">${entry.spent.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <Link href="/checkout">
          <Button className="mt-10 bg-purple-600 hover:bg-purple-700">🛒 Go to Checkout</Button>
        </Link>
      </div>
    </div>
  )
}
