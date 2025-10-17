'use client';

import { useState } from 'react';
import { GameCanvas } from './GameCanvas';
import { ShopView } from './ShopView';
import { LeaderboardView } from './LeaderboardView';
import { 
  PlayIcon, 
  ShoppingBagIcon, 
  TrophyIcon,
  CurrencyDollarIcon 
} from '@heroicons/react/24/outline';

type ViewType = 'game' | 'shop' | 'leaderboard';

export function GameView() {
  const [currentView, setCurrentView] = useState<ViewType>('game');
  const [coins, setCoins] = useState(1000);
  const [totalPoints, setTotalPoints] = useState(0);

  return (
    <div className="py-8">
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-xl overflow-hidden">
        <div className="flex border-b border-gray-700">
          <button
            onClick={() => setCurrentView('game')}
            className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 transition-colors ${
              currentView === 'game'
                ? 'bg-green-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <PlayIcon className="h-5 w-5" />
            <span className="font-semibold">Play Game</span>
          </button>
          <button
            onClick={() => setCurrentView('shop')}
            className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 transition-colors ${
              currentView === 'shop'
                ? 'bg-green-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <ShoppingBagIcon className="h-5 w-5" />
            <span className="font-semibold">Shop</span>
          </button>
          <button
            onClick={() => setCurrentView('leaderboard')}
            className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 transition-colors ${
              currentView === 'leaderboard'
                ? 'bg-green-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <TrophyIcon className="h-5 w-5" />
            <span className="font-semibold">Leaderboard</span>
          </button>
        </div>

        <div className="bg-gray-700 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CurrencyDollarIcon className="h-5 w-5 text-yellow-500" />
            <span className="text-sm text-gray-300">Coins:</span>
            <span className="text-lg font-bold text-yellow-500">{coins.toLocaleString()}</span>
          </div>
          <div className="flex items-center space-x-2">
            <TrophyIcon className="h-5 w-5 text-blue-500" />
            <span className="text-sm text-gray-300">Total Points:</span>
            <span className="text-lg font-bold text-blue-500">{totalPoints.toLocaleString()}</span>
          </div>
        </div>

        <div className="p-6">
          {currentView === 'game' && (
            <GameCanvas 
              onPointsEarned={(points) => setTotalPoints(prev => prev + points)}
              onCoinsSpent={(amount) => setCoins(prev => prev - amount)}
            />
          )}
          {currentView === 'shop' && (
            <ShopView 
              coins={coins}
              onPurchase={(cost) => setCoins(prev => prev - cost)}
            />
          )}
          {currentView === 'leaderboard' && (
            <LeaderboardView currentPoints={totalPoints} />
          )}
        </div>
      </div>
    </div>
  );
}
