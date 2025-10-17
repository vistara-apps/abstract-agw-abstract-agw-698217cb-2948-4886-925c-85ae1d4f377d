'use client';

import { useState } from 'react';
import { SparklesIcon, RocketLaunchIcon, StarIcon } from '@heroicons/react/24/outline';

interface ShopViewProps {
  coins: number;
  onPurchase: (cost: number) => void;
}

export function ShopView({ coins, onPurchase }: ShopViewProps) {
  const [selectedTab, setSelectedTab] = useState<'skins' | 'boosts' | 'pass'>('skins');

  const skins = [
    { id: 1, name: 'Classic Green', price: 0, owned: true, emoji: '🐸' },
    { id: 2, name: 'Golden Frog', price: 500, owned: false, emoji: '🟡' },
    { id: 3, name: 'Blue Toad', price: 750, owned: false, emoji: '🔵' },
    { id: 4, name: 'Red Jumper', price: 1000, owned: false, emoji: '🔴' },
    { id: 5, name: 'Rainbow Frog', price: 2000, owned: false, emoji: '🌈' },
    { id: 6, name: 'Ninja Toad', price: 3000, owned: false, emoji: '🥷' },
  ];

  const boosts = [
    { id: 1, name: '2x Score Boost', duration: '24 hours', price: 1000, multiplier: '2x' },
    { id: 2, name: '5x Score Boost', duration: '24 hours', price: 2500, multiplier: '5x' },
    { id: 3, name: 'Lucky Jump', duration: '10 jumps', price: 500, multiplier: 'Safe' },
  ];

  const handlePurchase = (price: number) => {
    if (coins >= price) {
      onPurchase(price);
      alert('Purchase successful!');
    } else {
      alert('Not enough coins!');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex space-x-2 border-b border-gray-700 pb-4">
        <button
          onClick={() => setSelectedTab('skins')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            selectedTab === 'skins'
              ? 'bg-green-500 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          <SparklesIcon className="h-5 w-5 inline mr-2" />
          Skins
        </button>
        <button
          onClick={() => setSelectedTab('boosts')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            selectedTab === 'boosts'
              ? 'bg-green-500 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          <RocketLaunchIcon className="h-5 w-5 inline mr-2" />
          Boosts
        </button>
        <button
          onClick={() => setSelectedTab('pass')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            selectedTab === 'pass'
              ? 'bg-green-500 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          <StarIcon className="h-5 w-5 inline mr-2" />
          Season Pass
        </button>
      </div>

      {selectedTab === 'skins' && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {skins.map((skin) => (
            <div
              key={skin.id}
              className="bg-gray-700 border border-gray-600 rounded-lg p-4 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-3">{skin.emoji}</div>
              <h4 className="font-semibold text-white mb-2">{skin.name}</h4>
              {skin.owned ? (
                <span className="inline-block bg-green-500 text-white text-xs px-3 py-1 rounded-full">
                  Owned
                </span>
              ) : (
                <>
                  <p className="text-yellow-500 font-bold mb-3">{skin.price} coins</p>
                  <button
                    onClick={() => handlePurchase(skin.price)}
                    disabled={coins < skin.price}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full"
                  >
                    Buy Now
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {selectedTab === 'boosts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {boosts.map((boost) => (
            <div
              key={boost.id}
              className="bg-gray-700 border border-gray-600 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-white text-lg mb-1">{boost.name}</h4>
                  <p className="text-sm text-gray-400">{boost.duration}</p>
                </div>
                <span className="bg-blue-500 text-white text-sm px-3 py-1 rounded-full">
                  {boost.multiplier}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-yellow-500 font-bold">{boost.price} coins</span>
                <button
                  onClick={() => handlePurchase(boost.price)}
                  disabled={coins < boost.price}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Activate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTab === 'pass' && (
        <div className="bg-gradient-to-br from-blue-900 to-blue-700 border-2 border-blue-500 rounded-lg p-8 text-center">
          <StarIcon className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-3xl font-bold text-white mb-2">Season Pass</h3>
          <p className="text-blue-200 mb-6">Unlock exclusive benefits for 30 days</p>
          
          <div className="bg-gray-900 bg-opacity-50 rounded-lg p-6 mb-6 text-left">
            <h4 className="font-semibold text-white mb-3">Includes:</h4>
            <ul className="space-y-2 text-blue-100">
              <li>✓ Access to crazy levels with special rewards</li>
              <li>✓ 3 missiles per day to clear obstacles</li>
              <li>✓ Reduced trap rate (60% instead of 70%)</li>
              <li>✓ Exclusive music tracks</li>
              <li>✓ 2x daily coin bonus</li>
              <li>✓ Priority leaderboard badge</li>
            </ul>
          </div>

          <div className="mb-6">
            <span className="text-4xl font-bold text-yellow-500">$20</span>
            <span className="text-blue-200 ml-2">/ month</span>
          </div>

          <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold px-8 py-3 rounded-lg text-lg transition-colors shadow-lg">
            Subscribe Now
          </button>
        </div>
      )}

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
        <p className="text-sm text-gray-400 text-center">
          Need more coins? Purchase coin bundles with ETH in the main menu
        </p>
      </div>
    </div>
  );
}
