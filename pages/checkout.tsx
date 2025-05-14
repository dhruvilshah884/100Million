"use client"

import { useState } from "react"
import Head from "next/head"
import Link from "next/link"
import { ArrowLeft, Trash2 } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/components/ui/use-toast"
import confetti from "canvas-confetti"

export default function Checkout() {
  const { cart, removeFromCart, clearCart, budget, initialBudget } = useCart()
  const { toast } = useToast()
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const totalSpent = initialBudget - budget

  const handleRemove = (id: number) => {
    removeFromCart(id)
    toast({
      title: "Item removed",
      description: "Item removed from your cart.",
    })
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add some items to your cart first!",
        variant: "destructive",
      })
      return
    }

    setIsCheckingOut(true)

    // Simulate checkout process
    setTimeout(() => {
      setIsCheckingOut(false)
      setIsComplete(true)

      // Trigger confetti if they spent at least $50M
      if (totalSpent > 50000000) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        })
      }
    }, 1500)
  }

  const formatPrice = (price: number) => {
    return `$${price.toLocaleString()}`
  }

  // Generate a funny message based on purchases
  const generateMessage = () => {
    if (cart.length === 0) return "You didn't buy anything. How boring!"

    const items = cart.map((item) => item.name)

    if (items.includes("T-Rex")) {
      return "Congrats! You now own a dinosaur. Hope you have a big backyard!"
    }

    if (items.includes("Mars Ticket")) {
      return "Pack your bags! You're going to Mars. Don't forget to bring snacks!"
    }

    if (items.includes("1 Trillion Toothpicks")) {
      return "A trillion toothpicks are being delivered to your house. Your neighbors are concerned."
    }

    if (items.includes("Personal Island")) {
      return "You're now an island owner! Time to learn how to fish."
    }

    if (cart.length > 2) {
      return "Wow, you went on quite the shopping spree! Your fake accountant is having a panic attack."
    }

    return "Thanks for shopping! Your imaginary purchases will never arrive."
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      <Head>
        <title>{isComplete ? "Purchase Complete" : "Checkout"} | $100M Store</title>
        <meta name="description" content="Checkout page for your $100 million shopping spree" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-purple-700 hover:text-purple-900 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Store
        </Link>

        {!isComplete ? (
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-8 text-purple-900">Your Cart</h1>

            {cart.length === 0 ? (
              <Card className="text-center p-8">
                <CardContent className="pt-6">
                  <p className="text-xl mb-4">Your cart is empty!</p>
                  <p className="text-gray-500 mb-6">Go back to the store and spend your fake millions.</p>
                  <Link href="/">
                    <Button>Return to Store</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Your Items</CardTitle>
                    <CardDescription>
                      You have {cart.length} item{cart.length !== 1 ? "s" : ""} in your cart
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between items-center py-3">
                        <div className="flex items-center">
                          <span className="text-3xl mr-3">{item.emoji}</span>
                          <div>
                            <h3 className="font-medium">{item.name}</h3>
                            <p className="text-sm text-gray-500">{formatPrice(item.price)}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => handleRemove(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}

                    <Separator className="my-4" />

                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <span className="font-medium">Total</span>
                        <span className="font-bold">{formatPrice(totalSpent)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Remaining Budget</span>
                        <span>{formatPrice(budget)}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full bg-purple-600 hover:bg-purple-700"
                      onClick={handleCheckout}
                      disabled={isCheckingOut}
                    >
                      {isCheckingOut ? "Processing..." : "Complete Purchase"}
                    </Button>
                  </CardFooter>
                </Card>
              </>
            )}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-6">
              <span className="inline-block text-7xl mb-4">
                {totalSpent > 75000000 ? "🤑" : totalSpent > 50000000 ? "🎉" : "👍"}
              </span>
            </div>

            <h1 className="text-3xl font-bold mb-4 text-purple-900">
              {budget <= 0 ? "You're Broke!" : "Purchase Complete!"}
            </h1>

            <Card className="mb-8">
              <CardContent className="pt-6">
                <p className="text-xl mb-6">{generateMessage()}</p>

                <div className="space-y-2 mb-6 text-left mx-auto max-w-xs">
                  <div className="flex justify-between">
                    <span>Starting Budget:</span>
                    <span className="font-medium">{formatPrice(initialBudget)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Amount Spent:</span>
                    <span className="font-medium">{formatPrice(totalSpent)}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between">
                    <span>Remaining:</span>
                    <span className={`font-bold ${budget <= 0 ? "text-red-500" : "text-green-600"}`}>
                      {formatPrice(budget)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="outline" onClick={clearCart} className="flex-1">
                    Start Over
                  </Button>
                  <Link href="/" className="flex-1">
                    <Button className="w-full">Continue Shopping</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
