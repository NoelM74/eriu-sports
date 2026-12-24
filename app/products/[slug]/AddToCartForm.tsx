"use client";

import { useState } from 'react';
import { ShoppingCart, Heart, X } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { pairDiscount } from '@/lib/offer';
import { useCurrency } from '@/lib/currency-context';
import { Product } from '@/lib/products';
import SizeChart from '@/components/SizeChart';
import { CHARTS, ageFor, chartFor } from '@/lib/size-chart';
import ChristmasNotice from '@/components/ChristmasNotice';
import type { ChristmasPhase } from '@/lib/christmas';

interface AddToCartFormProps {
    product: Product;
    sizes: string[];
    /** Christmas phase when the page was rendered, so the cut-off note matches the cached HTML. */
    christmas: ChristmasPhase;
}

export default function AddToCartForm({ product, sizes, christmas }: AddToCartFormProps) {
    const { addItem } = useCart();
    const { convertPrice, formatPrice } = useCurrency();
    const [selectedSize, setSelectedSize] = useState<string>('');
    const [quantity, setQuantity] = useState<number>(1);
    const [showToast, setShowToast] = useState(false);
    const [addedToWishlist, setAddedToWishlist] = useState(false);
    const [showSizeChart, setShowSizeChart] = useState(false);

    const totalPrice =
        convertPrice(product.price) * quantity - convertPrice(pairDiscount([{ price: product.price, quantity }]));

    const handleAddToCart = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedSize) {
            for (let i = 0; i < quantity; i++) {
                addItem(product, selectedSize);
            }
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
        }
    };

    const handleAddToWishlist = () => {
        const wishlist = JSON.parse(localStorage.getItem('eriu_wishlist') || '[]');
        if (!wishlist.includes(product.slug)) {
            wishlist.push(product.slug);
            localStorage.setItem('eriu_wishlist', JSON.stringify(wishlist));
            setAddedToWishlist(true);
            setTimeout(() => setAddedToWishlist(false), 2000);
        }
    };

    return (
        <>
            {/* Toast Notification */}
            {showToast && (
                <div className="fixed top-24 right-4 z-50 bg-[var(--color-emerald)] text-white px-6 py-4 shadow-lg rounded-md animate-fade-in">
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm font-medium">Added to bag</span>
                        <a href="/cart" className="underline ml-2 text-xs">View cart →</a>
                    </div>
                </div>
            )}

            {/* Size Chart Modal */}
            {showSizeChart && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 sm:p-4" onClick={() => setShowSizeChart(false)}>
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="size-chart-title"
                        className="bg-white shadow-2xl w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto p-5 sm:p-6 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setShowSizeChart(false)}
                            className="absolute top-3 right-3 p-1 text-gray-400 hover:text-gray-700 transition-colors"
                            aria-label="Close size chart"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <h2 id="size-chart-title" className="text-lg font-bold uppercase tracking-widest text-gray-900 mb-1">Find your size</h2>
                        <p className="text-sm text-gray-600 mb-4">{CHARTS[chartFor(product)].howTo}</p>
                        <SizeChart chart={chartFor(product)} available={sizes} />
                        <p className="mt-4 text-sm text-gray-700 bg-gray-50 border border-gray-200 p-3">
                            Not sure? Email your height and weight to{' '}
                            <a href="mailto:noel@eriusports.com" className="text-[var(--color-teal)] underline">noel@eriusports.com</a>{' '}
                            and we&apos;ll tell you which size to order.
                        </p>
                        <a href="/size-guide" className="mt-3 inline-block text-sm text-[var(--color-teal)] underline underline-offset-4">
                            How to measure
                        </a>
                    </div>
                </div>
            )}

            <form onSubmit={handleAddToCart} className="mt-10">
                <div className="mt-6 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-widest">
                        Size
                    </h3>
                    <button type="button" onClick={() => setShowSizeChart(true)} className="text-sm text-[var(--color-teal)] underline hover:text-[var(--color-emerald)] transition-colors">
                        Size Guide
                    </button>
                </div>

                <div className={`mt-4 grid ${sizes.length > 6 ? 'grid-cols-4 sm:grid-cols-7 gap-2' : sizes.length > 5 ? 'grid-cols-6 gap-2' : sizes.length > 4 ? 'grid-cols-5 gap-3' : 'grid-cols-4 gap-3'}`}>
                    {sizes.map((size) => {
                        const soldOut = product.soldOut.includes(size);
                        // Kids kits show the age instead of the size code.
                        const age = ageFor(product, size);
                        const name = age ? `Age ${age} (size ${size})` : size;
                        return (
                            <button
                                key={size}
                                type="button"
                                disabled={soldOut}
                                onClick={() => setSelectedSize(size)}
                                aria-label={soldOut ? `${name}, sold out` : name}
                                title={soldOut ? 'Sold out' : undefined}
                                className={`group relative flex items-center justify-center rounded-sm border px-2 py-4 text-sm font-medium uppercase transition-all ${soldOut
                                    ? 'bg-zinc-50 border-zinc-200 text-zinc-300 line-through cursor-not-allowed'
                                    : selectedSize === size
                                    ? 'bg-[var(--color-teal)] border-transparent text-white shadow-xl transform scale-105'
                                    : 'bg-white border-zinc-200 text-zinc-900 hover:bg-zinc-50'
                                    }`}
                            >
                                {age ? (
                                    <span className="flex flex-col items-center leading-tight">
                                        <span>{age}</span>
                                        <span className="text-[10px] normal-case opacity-70">years</span>
                                    </span>
                                ) : (
                                    size
                                )}
                            </button>
                        );
                    })}
                </div>
                {product.soldOut.length > 0 && (
                    <p className="text-xs text-gray-500 mt-2">
                        Crossed-out sizes are sold out. Email noel@eriusports.com and we&apos;ll let you know if they come back.
                    </p>
                )}

                {!selectedSize && (
                    <p className="text-sm text-red-500 font-medium mt-3 italic">
                        * Please select a size
                    </p>
                )}

                {/* Quantity Selector */}
                <div className="mt-6">
                    <label htmlFor="quantity" className="text-sm font-semibold text-gray-900 uppercase tracking-widest">
                        Quantity
                    </label>
                    <div className="mt-2 flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-sm hover:bg-gray-50 transition-colors"
                        >
                            -
                        </button>
                        <input
                            type="number"
                            id="quantity"
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-16 h-10 text-center border border-gray-300 rounded-sm focus:ring-[var(--color-emerald)] focus:border-[var(--color-emerald)]"
                            min="1"
                            max="10"
                        />
                        <button
                            type="button"
                            onClick={() => setQuantity(Math.min(10, quantity + 1))}
                            className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-sm hover:bg-gray-50 transition-colors"
                        >
                            +
                        </button>
                    </div>
                </div>

                <ChristmasNotice built={christmas} className="mt-8" />

                {/* Add to Cart CTA */}
                <div className="mt-8 flex border-t border-gray-200 pt-8 gap-x-4">
                    <button
                        type="submit"
                        disabled={!selectedSize}
                        className={`flex max-w-xs flex-1 items-center justify-center gap-2 rounded-sm border border-transparent px-8 py-4 text-base font-extrabold uppercase text-white shadow-lg transition-all ${!selectedSize
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-[var(--color-emerald)] hover:bg-[var(--color-navy)] hover:scale-[1.02] hover:shadow-2xl'
                            } sm:w-full`}
                    >
                        <ShoppingCart className="w-5 h-5" />
                        {selectedSize ? `Add to Bag - ${formatPrice(totalPrice)}` : 'Select Size'}
                    </button>
                    <button
                        type="button"
                        onClick={handleAddToWishlist}
                        className={`ml-4 flex items-center justify-center rounded-sm px-4 py-3 transition-colors ${addedToWishlist
                            ? 'text-red-500 bg-red-50'
                            : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                            }`}
                        aria-label="Add to wishlist"
                    >
                        <Heart className={`h-8 w-8 flex-shrink-0 ${addedToWishlist ? 'fill-current' : ''}`} />
                        <span className="sr-only">Add to favorites</span>
                    </button>
                </div>
            </form>
        </>
    );
}
