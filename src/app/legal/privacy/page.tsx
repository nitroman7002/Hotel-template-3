"use client";
import React from 'react';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-white pt-32 pb-20 font-serif px-6">
            <div className="max-w-3xl mx-auto space-y-12">
                <h1 className="text-4xl italic font-light tracking-tight text-[#004d4d]">Privacy Policy</h1>
                <div className="text-[14px] leading-8 text-gray-600 italic space-y-8">
                    <section className="space-y-4">
                        <h2 className="text-[11px] uppercase tracking-[0.2em] font-bold text-black not-italic">1. Introduction</h2>
                        <p>At Campbell Gray Hotels, we respect your privacy and are committed to protecting your personal data. This policy explains how we look after your data when you visit our website or book a stay with us.</p>
                    </section>
                    <section className="space-y-4 border-t pt-8">
                        <h2 className="text-[11px] uppercase tracking-[0.2em] font-bold text-black not-italic">2. Data Collection</h2>
                        <p>We collect information you provide directly to us, including your name, email, payment information, and stay preferences to provide a bespoke hospitality experience.</p>
                    </section>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 pt-10">Last Updated: January 2026</p>
                </div>
            </div>
        </div>
    );
}