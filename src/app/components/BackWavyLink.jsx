'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import WavyButton from './WavyButton';

export default function BackWavyLink({ href = '/all-facilities', label = 'Back to Listings' }) {
    return (
        <div className="mb-8">
            <WavyButton
                href={href}
                variant="ghost"
                className="px-5 py-2.5 rounded-xl text-sm font-medium"
            >
                <ArrowLeft size={16} />
                {label}
            </WavyButton>
        </div>
    );
}
