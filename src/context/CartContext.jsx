import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import { COUPONS, DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, TAX_RATE } from '../utils/constants'

const CartContext = createContext(null)
const STORAGE_KEY = 'gilded-oven-cart'

function loadInitialState() {
  if (typeof window === 'undefined') return { items: [] }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? { items: JSON.parse(raw) } : { items: [] }
  } catch {
    return { items: [] }
  }
}

/**
 * Cart line item key combines product id + selected weight/variant,
 * so the same product with two different weights are separate lines.
 */
function lineKey(productId, weight) {
  return `${productId}::${weight ?? 'default'}`
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, weight, quantity } = action.payload
      const key = lineKey(product.id, weight)
      const existing = state.items.find((item) => item.key === key)

      if (existing) {
        return {
          items: state.items.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          ),
        }
      }

      return {
        items: [
          ...state.items,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.images?.[0],
            weight: weight ?? product.weights?.[0] ?? null,
            quantity,
          },
        ],
      }
    }

    case 'UPDATE_QUANTITY': {
      const { key, quantity } = action.payload
      if (quantity <= 0) {
        return { items: state.items.filter((item) => item.key !== key) }
      }
      return {
        items: state.items.map((item) => (item.key === key ? { ...item, quantity } : item)),
      }
    }

    case 'REMOVE_ITEM':
      return { items: state.items.filter((item) => item.key !== action.payload.key) }

    case 'CLEAR_CART':
      return { items: [] }

    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialState)
  const [isDrawerOpen, setDrawerOpen] = useState(false)
  const [couponCode, setCouponCode] = useState(null)
  const [couponError, setCouponError] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    } catch {
      /* storage unavailable — fail silently */
    }
  }, [state.items])

  const addItem = (product, { weight, quantity = 1 } = {}) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, weight, quantity } })
    setDrawerOpen(true)
  }

  const updateQuantity = (key, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { key, quantity } })
  const removeItem = (key) => dispatch({ type: 'REMOVE_ITEM', payload: { key } })
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
    setCouponCode(null)
  }

  const applyCoupon = (rawCode) => {
    const code = rawCode.trim().toUpperCase()
    const coupon = COUPONS[code]
    setCouponError('')

    if (!coupon) {
      setCouponError('That coupon code is not valid.')
      return false
    }
    if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
      const remaining = (coupon.minSubtotal - subtotal).toFixed(2)
      setCouponError(`Add $${remaining} more to your cart to unlock this code (needs a $${coupon.minSubtotal} subtotal).`)
      return false
    }
    setCouponCode(code)
    return true
  }

  const removeCoupon = () => {
    setCouponCode(null)
    setCouponError('')
  }

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const activeCoupon = couponCode ? COUPONS[couponCode] : null

  const discount = useMemo(() => {
    if (!activeCoupon) return 0
    if (activeCoupon.type === 'percent') return +(subtotal * (activeCoupon.value / 100)).toFixed(2)
    if (activeCoupon.type === 'shipping') return 0 // handled via free shipping flag below
    return 0
  }, [activeCoupon, subtotal])

  const freeShipping = subtotal >= FREE_DELIVERY_THRESHOLD || activeCoupon?.type === 'shipping'
  const deliveryFee = state.items.length === 0 || freeShipping ? 0 : DELIVERY_FEE
  const tax = +((subtotal - discount) * TAX_RATE).toFixed(2)
  const total = +(subtotal - discount + deliveryFee + tax).toFixed(2)

  const value = {
    items: state.items,
    itemCount,
    subtotal,
    discount,
    deliveryFee,
    freeShipping,
    tax,
    total,
    isDrawerOpen,
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    couponCode,
    activeCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
