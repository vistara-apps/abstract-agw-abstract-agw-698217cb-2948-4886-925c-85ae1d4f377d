'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { GameView } from '@/components/GameView';
import { LandingView } from '@/components/LandingView';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        {isConnected ? <GameView /> : <LandingView />}
      </main>
    </div>
  );
}
