import ChatInterface from '@/components/ui/ChatInterface';
import React from "react";

export default function Instamint() {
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

  return (
    <div className="flex flex-col items-center min-h-screen p-4 w-full">
      <h1 className="text-4xl font-bold text-blue-600 mb-8">Instamint</h1>

      <ChatInterface />

    </div>
  );
}
