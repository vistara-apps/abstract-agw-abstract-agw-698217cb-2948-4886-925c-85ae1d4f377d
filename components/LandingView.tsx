'use client';

import { useConnect } from 'wagmi';
import { TrophyIcon, CurrencyDollarIcon, SparklesIcon, RocketLaunchIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

export function LandingView() {
  const { connect, connectors } = useConnect();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      if (connectors[0]) {
        await connect({ connector: connectors[0] });
      }
    } catch (error) {
      console.error('Connection failed:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const features = [
    {
      icon: CurrencyDollarIcon,
      title: 'ETH Betting',
      description: 'Bet $2-$5 ETH per round with instant payouts on Abstract L2',
    },
    {
      icon: TrophyIcon,
      title: 'High Stakes',
      description: '70% trap rate with 1-10x multipliers. Cash out or risk it all!',
    },
    {
      icon: SparklesIcon,
      title: 'Customization',
      description: 'Unlock unique toad skins and costumes with in-game coins',
    },
    {
      icon: RocketLaunchIcon,
      title: 'Boosts & Pass',
      description: 'Get 2x-5x multipliers and exclusive Season Pass benefits',
    },
  ];

  return (
    <div className="py-12 sm:py-20">
      <div className="text-center mb-12">
        <div className="text-8xl mb-6">🐸</div>
        <h2 className="text-5xl font-extrabold text-green-500 mb-4">
          Welcome to Froggy Runner
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
          An addictive high-stakes 2D endless runner with ETH betting, cosmetic customizations, and permanent boosts on Abstract L2
        </p>
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-4 rounded-lg transition-colors shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isConnecting ? 'Connecting...' : 'Connect Wallet to Start'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-800 border border-gray-700 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
          >
            <feature.icon className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-gray-400">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gray-800 border border-gray-700 rounded-lg p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-4">How to Play</h3>
        <ol className="space-y-3 text-gray-300">
          <li className="flex items-start">
            <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">1</span>
            <span>Connect your Abstract Global Wallet using email, social login, or passkeys</span>
          </li>
          <li className="flex items-start">
            <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">2</span>
            <span>Place your ETH bet ($2-$5) and start jumping across platforms</span>
          </li>
          <li className="flex items-start">
            <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">3</span>
            <span>Navigate the 70% trap rate and collect multipliers (1-10x)</span>
          </li>
          <li className="flex items-start">
            <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">4</span>
            <span>Cash out after your first safe jump or keep going for higher stakes</span>
          </li>
          <li className="flex items-start">
            <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">5</span>
            <span>Win ETH instantly or lose it all - the choice is yours!</span>
          </li>
        </ol>
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-gray-500">
          Powered by Abstract L2 • Chain ID: 11124 • Testnet
        </p>
        <a
          href="https://explorer.testnet.abs.xyz"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:text-blue-400 text-sm mt-2 inline-block"
        >
          View on Block Explorer →
        </a>
      </div>
    </div>
  );
}
