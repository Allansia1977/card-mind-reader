import { Club, Diamond, Heart, Spade } from 'lucide-react';
import { motion } from 'motion/react';

export interface PlayingCardProps {
  id: string;
  rank: string;
  suit: 'clubs' | 'diamonds' | 'hearts' | 'spades';
  isVisible: boolean;
}

export function PlayingCard({ rank, suit, isVisible }: Omit<PlayingCardProps, 'id'>) {
  const isRed = suit === 'hearts' || suit === 'diamonds';
  const colorClass = isRed ? 'text-red-600' : 'text-black';

  const SuitIcon = {
    clubs: Club,
    diamonds: Diamond,
    hearts: Heart,
    spades: Spade,
  }[suit];

  return (
    <motion.div
      initial={{ opacity: 1, scale: 1 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0.8,
        filter: isVisible ? 'blur(0px)' : 'blur(10px)',
      }}
      transition={{ duration: 0.5 }}
      className={`relative w-20 h-28 sm:w-32 sm:h-48 bg-white rounded-lg sm:rounded-xl shadow-lg border border-gray-200 flex flex-col items-center justify-center select-none ${colorClass}`}
    >
      <div className="absolute top-1 left-1 sm:top-2 sm:left-2 flex flex-col items-center leading-none">
        <span className="font-bold text-base sm:text-xl">{rank}</span>
        <SuitIcon className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" />
      </div>
      
      <SuitIcon className="w-8 h-8 sm:w-16 sm:h-16" fill="currentColor" />

      <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 flex flex-col items-center leading-none rotate-180">
        <span className="font-bold text-base sm:text-xl">{rank}</span>
        <SuitIcon className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" />
      </div>
    </motion.div>
  );
}
