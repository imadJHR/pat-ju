"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

// FIXED: Updated CartItem type to include `unit` property
export type CartItem = {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  unit: "kg" | "piece"
  image: string
  category: {
    en: string
    fr: string
    ar: string
  }
}

type Translatable = {
  en: string
  fr: string
  ar: string
}

type Product = {
  id: string
  name: string
  price: number
  unit?: "kg" | "piece"
  images?: string[]
  category?: Translatable
  quantityStep?: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  getItemCount: () => number
  getSubtotal: () => number
  getWeightTotal: () => number
  getPieceTotal: () => number
  getTotalQuantity: () => number // NEW: Returns total quantity of all items
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product: Product, quantity?: number) => {
        // Input validation
        if (!product?.id || !product.name || typeof product.price !== 'number' || product.price < 0) {
          console.error('Invalid product data:', product)
          return
        }

        const unit = product.unit || 'kg'
        const defaultQuantity = unit === 'kg' ? 0.5 : 1
        const quantityToAdd = typeof quantity === 'number' && quantity > 0
          ? quantity
          : product.quantityStep || defaultQuantity

        if (quantityToAdd <= 0) {
          console.error('Quantity must be greater than 0')
          return
        }

        const { items } = get()
        const existingItemIndex = items.findIndex((item) => item.productId === product.id)

        // If item exists and has same unit, update quantity
        if (existingItemIndex !== -1) {
          const existingItem = items[existingItemIndex]
          
          if (existingItem.unit !== unit) {
            console.error("Cannot add product with a different unit to an existing item.")
            return
          }

          const newQuantity = parseFloat((existingItem.quantity + quantityToAdd).toFixed(3))
          const newItems = [...items]
          newItems[existingItemIndex] = {
            ...existingItem,
            quantity: newQuantity
          }
          
          set({ items: newItems })
        } else {
          // Create new cart item
          const newItem: CartItem = {
            id: `cart-${product.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: quantityToAdd,
            unit: unit,
            image: product.images?.[0] || '/default-image.jpg',
            category: product.category || { en: 'Uncategorized', fr: 'Non catégorisé', ar: 'غير مصنف' },
          }
          set({ items: [...items, newItem] })
        }
      },

      removeItem: (itemId: string) => {
        set({ items: get().items.filter((item) => item.id !== itemId) })
      },

      updateQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(itemId)
          return
        }

        const maxQuantity = 1000
        const safeQuantity = Math.min(quantity, maxQuantity)
        
        set({
          items: get().items.map((item) => {
            if (item.id === itemId) {
              // For pieces, ensure whole number; for kg, allow decimals
              const finalQuantity = item.unit === 'piece' 
                ? Math.round(safeQuantity)
                : parseFloat(safeQuantity.toFixed(3))
              
              return { ...item, quantity: finalQuantity }
            }
            return item
          }),
        })
      },

      clearCart: () => {
        set({ items: [] })
      },

      openCart: () => {
        set({ isOpen: true })
      },

      closeCart: () => {
        set({ isOpen: false })
      },

      getItemCount: () => {
        return get().items.length
      },

      getSubtotal: () => {
        return parseFloat(get().items
          .reduce((total, item) => total + (item.price * item.quantity), 0)
          .toFixed(2))
      },

      getWeightTotal: () => {
        const kgItems = get().items.filter(item => item.unit === 'kg')
        return parseFloat(kgItems
          .reduce((total, item) => total + item.quantity, 0)
          .toFixed(3))
      },

      getPieceTotal: () => {
        const pieceItems = get().items.filter(item => item.unit === 'piece')
        return pieceItems.reduce((total, item) => total + item.quantity, 0)
      },

      // NEW: Get total quantity of all items (useful for cart badge)
      getTotalQuantity: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },
    }),
    {
      name: "cart-storage",
      version: 2,
      migrate: (persistedState: unknown, version: number) => {
        // Migration logic for future version changes
        if (version === 0 || version === 1) {
          // Migrate from older versions if needed
          const state = (persistedState ?? {}) as {
            items?: { unit?: string }[];
            [key: string]: unknown;
          };
          return {
            ...state,
            items: state.items?.map((item) => ({
              ...item,
              unit: item.unit || 'kg' // Add default unit for migrated items
            })) || []
          }
        }
        return persistedState
      },
    },
  ),
)