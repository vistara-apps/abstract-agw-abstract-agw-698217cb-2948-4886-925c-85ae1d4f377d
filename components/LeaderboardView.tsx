'use client';

import { TrophyIcon, StarIcon } from '@heroicons/react/24/outline';

interface LeaderboardViewProps {
  currentPoints: number;
}

export function LeaderboardView({ currentPoints }: LeaderboardViewProps) {
  const leaderboardData = [
    { rank: 1, address: '0x1234...5678', points: 125000, hasPass: true },
    { rank: 2, address: '0x8765...4321', points: 98500, hasPass: true },
    { rank: 3, address: '0xabcd...efgh', points: 87200, hasPass: false },
    { rank: 4, address: '0x9876...1234', points: 76800, hasPass: true },
    { rank: 5, address: '0x5555...9999', points: 65400, hasPass: false },
    { rank: 6, address: '0x3333...7777', points: 54200, hasPass: false },
    { rank: 7, address: '0x2222...8888', points: 48900, hasPass: true },
    { rank: 8, address: '0x4444...6666', points: 42100, hasPass: false },
    { rank: 9, address: '0x7777...3333', points: 38700, hasPass: false },
    { rank: 10, address: '0x6666...4444', points: 32500, hasPass: true },
  ];

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-gray-400';
    if (rank === 3) return 'text-orange-500';
    return 'text-gray-500';
  };

  const getRankBg = (rank: number) => {
    if (rank === 1) return 'bg-yellow-500';
    if (rank === 2) return 'bg-gray-400';
    if (rank === 3) return 'bg-orange-500';
    return 'bg-gray-600';
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 border border-blue-500 rounded-lg p-6 text-center">
        <TrophyIcon className="h-12 w-12 text-yellow-500 mx-auto mb-3" />
        <h3 className="text-2xl font-bold text-white mb-2">Your Stats</h3>
        <div className="text-4xl font-bold text-yellow-500">{currentPoints.toLocaleString()}</div>
        <p className="text-blue-200 mt-2">Total Points Earned</p>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
        <div className="bg-gray-700 px-6 py-4 border-b border-gray-600">
          <h3 className="text-xl font-bold text-white">Global Leaderboard</h3>
          <p className="text-sm text-gray-400">Top players this season</p>
        </div>

        <div className="divide-y divide-gray-700">
          {leaderboardData.map((entry) => (
            <div
              key={entry.rank}
              className="px-6 py-4 hover:bg-gray-700 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <div
                  className={`${getRankBg(entry.rank)} text-white font-bold w-10 h-10 rounded-full flex items-center justify-center`}
                >
                  {entry.rank}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-white font-mono">{entry.address}</span>
                    {entry.hasPass && (
                      <StarIcon className="h-4 w-4 text-yellow-500" title="Season Pass Holder" />
                    )}
                  </div>
                  <span className="text-sm text-gray-400">
                    {entry.points.toLocaleString()} points
                  </span>
                </div>
              </div>
              <TrophyIcon className={`h-6 w-6 ${getRankColor(entry.rank)}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
        <p className="text-sm text-gray-400 text-center">
          Leaderboard updates every 5 minutes • Points earned from all game rounds
        </p>
      </div>
    </div>
  );
}
