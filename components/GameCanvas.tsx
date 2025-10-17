'use client';

import { useState, useEffect } from 'react';
import { useSendTransaction, useAccount } from 'wagmi';
import { parseEther } from 'viem';
import { 
  PlayIcon, 
  BanknotesIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

interface GameCanvasProps {
  onPointsEarned: (points: number) => void;
  onCoinsSpent: (amount: number) => void;
}

export function GameCanvas({ onPointsEarned, onCoinsSpent }: GameCanvasProps) {
  const { address } = useAccount();
  const { sendTransaction, isPending, isSuccess, isError } = useSendTransaction();
  
  const [betAmount, setBetAmount] = useState('0.002');
  const [gameState, setGameState] = useState<'idle' | 'betting' | 'playing' | 'won' | 'lost'>('idle');
  const [currentScore, setCurrentScore] = useState(0);
  const [currentMultiplier, setCurrentMultiplier] = useState(1);
  const [jumps, setJumps] = useState(0);
  const [canCashOut, setCanCashOut] = useState(false);

  const startGame = async () => {
    if (!address) return;
    
    setGameState('betting');
    onCoinsSpent(100);
    
    try {
      await sendTransaction({
        to: address,
        value: parseEther(betAmount),
      });
      
      setGameState('playing');
      setCurrentScore(0);
      setJumps(0);
      setCanCashOut(false);
    } catch (error) {
      console.error('Bet failed:', error);
      setGameState('idle');
    }
  };

  const makeJump = () => {
    const isSafe = Math.random() > 0.7;
    const multiplier = Math.floor(Math.random() * 10) + 1;
    
    if (isSafe) {
      const points = 100 * multiplier;
      setCurrentScore(prev => prev + points);
      setCurrentMultiplier(multiplier);
      setJumps(prev => prev + 1);
      setCanCashOut(true);
    } else {
      setGameState('lost');
      onPointsEarned(currentScore);
    }
  };

  const cashOut = () => {
    setGameState('won');
    onPointsEarned(currentScore);
  };

  const resetGame = () => {
    setGameState('idle');
    setCurrentScore(0);
    setJumps(0);
    setCanCashOut(false);
    setCurrentMultiplier(1);
  };

  useEffect(() => {
    if (isSuccess && gameState === 'betting') {
      setGameState('playing');
    }
    if (isError && gameState === 'betting') {
      setGameState('idle');
    }
  }, [isSuccess, isError, gameState]);

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 border-2 border-gray-700 rounded-lg p-8 min-h-96 flex flex-col items-center justify-center">
        {gameState === 'idle' && (
          <div className="text-center space-y-6">
            <div className="text-6xl mb-4">🐸</div>
            <h3 className="text-2xl font-bold text-white">Ready to Jump?</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Bet Amount (ETH)</label>
                <input
                  type="number"
                  min="0.002"
                  max="0.005"
                  step="0.001"
                  value={betAmount}
                  onChange={(e) => setBetAmount(e.target.value)}
                  className="bg-gray-800 border border-gray-600 text-white px-4 py-2 rounded-lg w-48 text-center"
                />
                <p className="text-xs text-gray-500 mt-1">Min: 0.002 ETH • Max: 0.005 ETH</p>
              </div>
              <button
                onClick={startGame}
                disabled={isPending}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg transition-colors shadow-md flex items-center space-x-2 mx-auto disabled:opacity-50"
              >
                <PlayIcon className="h-5 w-5" />
                <span>{isPending ? 'Starting...' : 'Start Game (100 coins)'}</span>
              </button>
            </div>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="text-center space-y-6 w-full">
            <div className="text-6xl mb-4 animate-bounce">🐸</div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Score</p>
                <p className="text-2xl font-bold text-green-500">{currentScore}</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Multiplier</p>
                <p className="text-2xl font-bold text-yellow-500">{currentMultiplier}x</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Jumps</p>
                <p className="text-2xl font-bold text-blue-500">{jumps}</p>
              </div>
            </div>
            <div className="flex space-x-4 justify-center">
              <button
                onClick={makeJump}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors shadow-md"
              >
                Jump! 🦘
              </button>
              {canCashOut && (
                <button
                  onClick={cashOut}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors shadow-md flex items-center space-x-2"
                >
                  <BanknotesIcon className="h-5 w-5" />
                  <span>Cash Out</span>
                </button>
              )}
            </div>
            <p className="text-sm text-gray-400">70% chance of trap! Risk it all or cash out?</p>
          </div>
        )}

        {gameState === 'won' && (
          <div className="text-center space-y-6">
            <CheckCircleIcon className="h-24 w-24 text-green-500 mx-auto" />
            <h3 className="text-3xl font-bold text-green-500">You Won!</h3>
            <div className="bg-gray-800 p-6 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Final Score</p>
              <p className="text-4xl font-bold text-green-500">{currentScore}</p>
              <p className="text-sm text-gray-400 mt-4">Points added to leaderboard</p>
            </div>
            <button
              onClick={resetGame}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg transition-colors shadow-md"
            >
              Play Again
            </button>
          </div>
        )}

        {gameState === 'lost' && (
          <div className="text-center space-y-6">
            <ExclamationTriangleIcon className="h-24 w-24 text-red-500 mx-auto" />
            <h3 className="text-3xl font-bold text-red-500">Game Over!</h3>
            <div className="bg-gray-800 p-6 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">You hit a trap!</p>
              <p className="text-2xl font-bold text-gray-300">Score: {currentScore}</p>
              <p className="text-sm text-gray-400 mt-4">Better luck next time!</p>
            </div>
            <button
              onClick={resetGame}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg transition-colors shadow-md"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-gray-300 mb-2">Game Rules</h4>
        <ul className="text-xs text-gray-400 space-y-1">
          <li>• Each jump has a 70% chance of hitting a trap</li>
          <li>• Successful jumps earn 100 points × random multiplier (1-10x)</li>
          <li>• Cash out after first safe jump or keep going for more</li>
          <li>• Hit a trap and lose everything!</li>
        </ul>
      </div>
    </div>
  );
}
