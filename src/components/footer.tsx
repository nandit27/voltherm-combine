'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Facebook, Instagram, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import { type ContactInfo, getContactInfo } from '@/lib/adminData';

const Footer = () => {
    const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);

    useEffect(() => {
        setContactInfo(getContactInfo());
    }, []);

    if (!contactInfo) return null;

    const { sales, socialMedia, mainAddress } = contactInfo;

    return (
        <footer className='bg-white border-t border-neutral-200/60'>
            <div className='mx-auto max-w-7xl px-6 py-16 md:py-20'>
                <div className='grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12'>
                    {/* Brand Column */}
                    <div className='lg:col-span-4 flex flex-col space-y-6'>
                        <Link href='/' className='flex items-center gap-3 group'>
                            <Image
                                src='/images/logon.png'
                                alt='Voltherm Logo'
                                width={32}
                                height={32}
                                className='object-contain transition-transform duration-500 group-hover:scale-105'
                            />
                            <span className='font-extrabold text-xl tracking-tight text-neutral-900 font-outfit uppercase'>
                                VOLTHERM
                            </span>
                        </Link>
                        <p className='text-neutral-500 text-sm font-outfit leading-relaxed max-w-xs'>
                            Designing, engineering, and manufacturing advanced high-density lithium battery solutions for EV, solar, drone, and telecom applications.
                        </p>
                        <div className='flex items-center gap-3'>
                            {socialMedia?.facebook && (
                                <a href={socialMedia.facebook} target='_blank' rel='noopener noreferrer' className='group rounded-full bg-neutral-100 p-2.5 transition-all hover:bg-[#E8610A]'>
                                    <Facebook size={16} className='text-neutral-600 transition-colors group-hover:text-white' />
                                </a>
                            )}
                            {socialMedia?.instagram && (
                                <a href={socialMedia.instagram} target='_blank' rel='noopener noreferrer' className='group rounded-full bg-neutral-100 p-2.5 transition-all hover:bg-[#E8610A]'>
                                    <Instagram size={16} className='text-neutral-600 transition-colors group-hover:text-white' />
                                </a>
                            )}
                            {socialMedia?.twitter && (
                                <a href={socialMedia.twitter} target='_blank' rel='noopener noreferrer' className='group rounded-full bg-neutral-100 p-2.5 transition-all hover:bg-[#E8610A]'>
                                    <Twitter size={16} className='text-neutral-600 transition-colors group-hover:text-white' />
                                </a>
                            )}
                            {socialMedia?.linkedin && (
                                <a href={socialMedia.linkedin} target='_blank' rel='noopener noreferrer' className='group rounded-full bg-neutral-100 p-2.5 transition-all hover:bg-[#E8610A]'>
                                    <Linkedin size={16} className='text-neutral-600 transition-colors group-hover:text-white' />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className='lg:col-span-2 flex flex-col space-y-5'>
                        <h4 className='font-extrabold text-sm uppercase tracking-widest text-neutral-900 font-outfit'>Quick Links</h4>
                        <ul className='space-y-3.5'>
                            <li>
                                <Link href='/store' className='text-sm font-medium text-neutral-500 hover:text-[#E8610A] transition-colors font-outfit'>
                                    Browse Products
                                </Link>
                            </li>
                            <li>
                                <Link href='/aboutus' className='text-sm font-medium text-neutral-500 hover:text-[#E8610A] transition-colors font-outfit'>
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href='/contact' className='text-sm font-medium text-neutral-500 hover:text-[#E8610A] transition-colors font-outfit'>
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className='lg:col-span-3 flex flex-col space-y-5'>
                        <h4 className='font-extrabold text-sm uppercase tracking-widest text-neutral-900 font-outfit'>Contact</h4>
                        <ul className='space-y-3.5'>
                            {sales?.email && (
                                <li>
                                    <a href={`mailto:${sales.email}`} className='text-sm font-medium text-neutral-500 hover:text-[#E8610A] transition-colors font-outfit'>
                                        {sales.email}
                                    </a>
                                </li>
                            )}
                            {sales?.phone && (
                                <li>
                                    <a href={`tel:${sales.phone}`} className='text-sm font-medium text-neutral-500 hover:text-[#E8610A] transition-colors font-outfit'>
                                        {sales.phone}
                                    </a>
                                </li>
                            )}
                            {mainAddress && (
                                <li className='text-sm font-medium text-neutral-500 font-outfit leading-relaxed'>
                                    {mainAddress.addressLine1}<br />
                                    {mainAddress.city}, {mainAddress.state} - {mainAddress.pincode}
                                </li>
                            )}
                        </ul>
                    </div>

                    {/* Certifications & CTA */}
                    <div className='lg:col-span-3 flex flex-col space-y-5'>
                        <h4 className='font-extrabold text-sm uppercase tracking-widest text-neutral-900 font-outfit'>Certifications</h4>
                        <div className='flex flex-wrap gap-3'>
                            <span className='rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-bold text-neutral-500 font-outfit'>
                                ISO 9001
                            </span>
                            <span className='rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-bold text-neutral-500 font-outfit'>
                                BIS Certified
                            </span>
                            <span className='rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-bold text-neutral-500 font-outfit'>
                                IEC 62619
                            </span>
                        </div>
                        <Link
                            href='/contact'
                            className='group inline-flex items-center gap-1.5 rounded-full bg-[#111] hover:bg-[#E8610A] text-white text-xs font-bold px-5 py-2.5 transition-all duration-300 w-fit shadow-md'
                        >
                            Get in Touch
                            <ArrowRight size={12} className='transition-transform duration-300 group-hover:translate-x-0.5' />
                        </Link>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className='mt-16 pt-8 border-t border-neutral-200/60 flex flex-col md:flex-row items-center justify-between gap-4'>
                    <p className='text-xs font-medium text-neutral-400 font-outfit'>
                        &copy; {new Date().getFullYear()} Voltherm Technologies. All rights reserved.
                    </p>
                    <div className='flex items-center gap-6'>
                        <a href='#' className='text-xs font-medium text-neutral-400 hover:text-neutral-900 transition-colors font-outfit'>
                            Privacy Policy
                        </a>
                        <a href='#' className='text-xs font-medium text-neutral-400 hover:text-neutral-900 transition-colors font-outfit'>
                            Terms of Service
                        </a>
                        {socialMedia?.indiamart && (
                            <a
                                href={socialMedia.indiamart}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='text-xs font-bold text-neutral-400 hover:text-[#E8610A] transition-colors font-outfit'
                            >
                                IndiaMART
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
