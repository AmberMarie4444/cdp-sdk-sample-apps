'use client';

import React, { useState, useEffect } from 'react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function AaveInteraction() {
    return (
        <div className="min-h-screen bg-white text-gray-800 flex items-center justify-center">
            <div className="text-center p-8">
                <h1 className="text-2xl font-bold text-red-600 mb-4">App is deprecated</h1>
                <p className="text-lg">
                    Please visit{' '}
                    <a 
                        href="https://docs.cdp.coinbase.com/wallet-api/v2/introduction/welcome" 
                        className="text-blue-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        CDP Wallet API v2
                    </a>
                    .
                </p>
            </div>
        </div>
    );
}