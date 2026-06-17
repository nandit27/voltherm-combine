'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles, Bolt, ShieldCheck, Leaf, Zap } from 'lucide-react';
import { type Product } from '@/lib/adminData';
import { hybridDataService } from '@/lib/dataService';

const ORANGE = '#E8610A';

const categoryIcons: Record<string, React.ReactNode> = {
    battery: <Bolt className='h-4 w-4' />,
    solar: <Zap className='h-4 w-4' />,
    safety: <ShieldCheck className='h-4 w-4' />,
    eco: <Leaf className='h-4 w-4' />,
};

const features = [
    { label: 'High Energy Density', icon: <Bolt className='h-3.5 w-3.5' /> },
    { label: 'Smart BMS Protected', icon: <ShieldCheck className='h-3.5 w-3.5' /> },
    { label: 'Eco-Friendly Design', icon: <Leaf className='h-3.5 w-3.5' /> },
];

export default function ProductCarouselDemo() {
    const [products, setProducts] = useState<Product[]>([]);
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(0);
    const [autoPlay, setAutoPlay] = useState(true);
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        const loadFeaturedProducts = async () => {
            try {
                const featuredProducts = await hybridDataService.getFeaturedProducts();
                setProducts(featuredProducts);
            } catch (error) {
                console.error('Failed to load featured products:', error);
            }
        };
        loadFeaturedProducts();
    }, []);

    useEffect(() => {
        if (!autoPlay || products.length === 0) return;
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent((prev) => (prev + 1) % products.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [autoPlay, products.length]);

    const goTo = useCallback((idx: number) => {
        if (isTransitioning) return;
        setDirection(idx > current ? 1 : -1);
        setCurrent(idx);
        setAutoPlay(false);
    }, [current, isTransitioning]);

    const next = useCallback(() => {
        if (isTransitioning || products.length === 0) return;
        setDirection(1);
        setCurrent((prev) => (prev + 1) % products.length);
        setAutoPlay(false);
    }, [isTransitioning, products.length]);

    const prev = useCallback(() => {
        if (isTransitioning || products.length === 0) return;
        setDirection(-1);
        setCurrent((prev) => (prev - 1 + products.length) % products.length);
        setAutoPlay(false);
    }, [isTransitioning, products.length]);

    if (products.length === 0) return null;
    const product = products[current];
    if (!product) return null;

    return (
        <div className='relative w-full min-h-screen flex items-center justify-center py-24 px-4 overflow-hidden bg-transparent'>
            {/* Animated background orbs */}
            <div className='absolute inset-0 overflow-hidden pointer-events-none'>
                <div className='absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[#E8610A]/8 to-amber-200/5 blur-3xl'></div>
                <div className='absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-[#E8610A]/5 to-orange-100/8 blur-3xl'></div>
                <div className='absolute top-1/3 left-1/4 h-64 w-64 rounded-full bg-gradient-to-r from-[#E8610A]/4 to-transparent blur-2xl'></div>

                {/* Subtle dot grid */}
                <div
                    className='absolute inset-0 opacity-[0.03]'
                    style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, #E8610A 1px, transparent 0)`,
                        backgroundSize: '40px 40px',
                    }}
                />
            </div>

            <div className='relative z-10 w-full max-w-7xl mx-auto'>
                {/* Section Header */}
                <div className='mb-16 text-center'>
                    <div className='inline-flex items-center gap-2 mb-4 rounded-full border border-[#E8610A]/20 bg-[#E8610A]/5 px-5 py-1.5'>
                        <Sparkles className='h-3.5 w-3.5 text-[#E8610A]' />
                        <span className='text-xs font-bold uppercase tracking-[0.15em] text-[#E8610A]'>
                            Featured Systems
                        </span>
                    </div>
                    <h2 className='mb-4 text-4xl font-extrabold text-neutral-900 md:text-5xl tracking-tight'>
                        Our Product Range
                    </h2>
                    <p className='text-lg font-medium text-neutral-500 max-w-2xl mx-auto'>
                        Explore our cutting-edge energy solutions built for scale
                    </p>
                    {/* Decorative accent */}
                    <div className='mx-auto mt-6 flex items-center justify-center gap-2'>
                        <span className='block h-px w-12 bg-[#E8610A]/30' />
                        <span className='block h-1.5 w-1.5 rounded-full bg-[#E8610A]' />
                        <span className='block h-px w-12 bg-[#E8610A]/30' />
                    </div>
                </div>

                <div className='grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center'>
                    {/* Left - Image Carousel */}
                    <div className='relative'>
                        <div className='relative h-[400px] md:h-[550px] rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 bg-neutral-50 group'>
                            {/* Decorative corner accents */}
                            <div className='absolute top-0 left-0 z-30 w-20 h-20'>
                                <div className='absolute top-3 left-3 w-8 h-px bg-[#E8610A]/40' />
                                <div className='absolute top-3 left-3 w-px h-8 bg-[#E8610A]/40' />
                            </div>
                            <div className='absolute bottom-0 right-0 z-30 w-20 h-20'>
                                <div className='absolute bottom-3 right-3 w-8 h-px bg-[#E8610A]/40' />
                                <div className='absolute bottom-3 right-3 w-px h-8 bg-[#E8610A]/40' />
                            </div>

                            {/* Featured ribbon */}
                            <div className='absolute top-5 left-0 z-30'>
                                <div className='relative bg-[#E8610A] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg'>
                                    Featured
                                    <div className='absolute top-full left-0 border-l-[10px] border-l-[#E8610A] border-r-[10px] border-r-transparent border-b-[6px] border-b-transparent' />
                                </div>
                            </div>

                            {/* Background gradient backing */}
                            <div className='absolute inset-0 bg-gradient-to-br from-neutral-50 to-white z-0' />

                            {/* Image with crossfade */}
                            <div className='absolute inset-0 z-10'>
                                {products.map((p, idx) => (
                                    <div
                                        key={p.id}
                                        className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                                            idx === current
                                                ? 'opacity-100 scale-100'
                                                : 'opacity-0 scale-105'
                                        }`}
                                    >
                                        <Image
                                            src={p.image?.startsWith('/') ? p.image : (p.image || '/placeholder-image.jpg')}
                                            alt={p.title}
                                            fill
                                            className='object-cover'
                                            priority={idx === current}
                                            unoptimized
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Gradient overlay at bottom for text readability */}
                            <div className='absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 via-black/10 to-transparent z-20' />

                            {/* Shine effect on hover */}
                            <div className='absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700'>
                                <div className='absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent' />
                            </div>

                            {/* Navigation arrows */}
                            <div className='absolute left-4 right-4 top-1/2 -translate-y-1/2 flex justify-between z-30'>
                                <button
                                    onClick={prev}
                                    className='rounded-full border border-white/30 bg-white/10 backdrop-blur-md p-3 shadow-lg transition-all duration-300 hover:bg-white hover:text-[#E8610A] text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#E8610A] focus:ring-offset-2'
                                    aria-label='Previous product'
                                >
                                    <ChevronLeft className='h-5 w-5' />
                                </button>
                                <button
                                    onClick={next}
                                    className='rounded-full border border-white/30 bg-white/10 backdrop-blur-md p-3 shadow-lg transition-all duration-300 hover:bg-white hover:text-[#E8610A] text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#E8610A] focus:ring-offset-2'
                                    aria-label='Next product'
                                >
                                    <ChevronRight className='h-5 w-5' />
                                </button>
                            </div>

                            {/* Dots */}
                            <div className='absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-30'>
                                {products.map((p, idx) => (
                                    <button
                                        key={`dot-${p.id}-${idx}`}
                                        onClick={() => goTo(idx)}
                                        className={`transition-all duration-300 rounded-full focus:outline-none ${
                                            idx === current
                                                ? 'w-8 h-2.5 bg-white shadow-[0_0_12px_rgba(232,97,10,0.5)]'
                                                : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/80'
                                        }`}
                                        aria-label={`Go to product ${idx + 1}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Quick feature pills below image */}
                        <div className='mt-4 flex flex-wrap gap-2 justify-center'>
                            {features.map((f, i) => (
                                <span
                                    key={i}
                                    className='inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 shadow-sm'
                                >
                                    <span className='text-[#E8610A]'>{f.icon}</span>
                                    {f.label}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Right - Content */}
                    <div className='space-y-7 flex flex-col justify-center'>
                        {/* Product badge */}
                        <div className='inline-flex items-center gap-2 rounded-full border border-[#E8610A]/20 bg-[#E8610A]/5 px-4 py-2'>
                            <span className='relative flex h-2.5 w-2.5'>
                                <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E8610A] opacity-40' />
                                <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E8610A]' />
                            </span>
                            <span className='text-sm font-bold text-[#E8610A]'>
                                Product {current + 1} of {products.length}
                            </span>
                        </div>

                        {/* Title + Description */}
                        <div>
                            <h3 className='text-4xl md:text-5xl font-extrabold text-neutral-900 mb-5 tracking-tight leading-tight'>
                                {product.title}
                            </h3>
                            <p className='text-lg text-neutral-500 leading-relaxed font-medium'>
                                {product.description}
                            </p>
                        </div>

                        {/* Specs grid */}
                        <div className='grid grid-cols-2 md:grid-cols-3 gap-3'>
                            {product.specs.map((spec, idx) => (
                                <div
                                    key={idx}
                                    className='group/spec rounded-2xl bg-white border border-neutral-200 p-4 text-center transition-all duration-300 hover:border-[#E8610A]/30 hover:shadow-lg hover:-translate-y-0.5 relative overflow-hidden'
                                >
                                    {/* Hover gradient overlay */}
                                    <div className='absolute inset-0 bg-gradient-to-b from-[#E8610A]/0 to-[#E8610A]/5 opacity-0 group-hover/spec:opacity-100 transition-opacity duration-300' />
                                    <div className='relative z-10'>
                                        <p className='font-bold text-neutral-800 text-sm leading-snug'>
                                            {spec}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className='flex flex-col gap-4 pt-4 sm:flex-row'>
                            <a
                                href='#'
                                className='group relative flex items-center justify-center overflow-hidden rounded-xl bg-[#E8610A] px-8 py-4 text-base font-bold text-white shadow-lg shadow-[#E8610A]/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#E8610A]/35'
                            >
                                <div className='absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full' />
                                <span className='relative z-10 flex items-center'>
                                    Learn More
                                    <ArrowRight className='ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5' />
                                </span>
                            </a>
                            <a
                                href='#'
                                className='group flex items-center justify-center gap-2 rounded-xl border-2 border-neutral-200 bg-white px-8 py-4 text-base font-bold text-neutral-700 shadow-sm transition-all duration-300 hover:border-[#E8610A]/40 hover:text-[#E8610A] hover:shadow-md hover:-translate-y-0.5'
                            >
                                Request Demo
                                <ArrowRight className='h-4 w-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0' />
                            </a>
                        </div>

                        {/* Progress */}
                        <div className='flex items-center gap-3 pt-2'>
                            <div className='flex-1 h-1.5 bg-neutral-100 rounded-full overflow-hidden'>
                                <div
                                    className='h-full rounded-full transition-all duration-700 ease-out'
                                    style={{
                                        width: `${((current + 1) / products.length) * 100}%`,
                                        background: `linear-gradient(90deg, ${ORANGE}, #f97316)`,
                                    }}
                                />
                            </div>
                            <span className='text-xs font-bold text-neutral-400 tabular-nums'>
                                {String(current + 1).padStart(2, '0')}/{String(products.length).padStart(2, '0')}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
