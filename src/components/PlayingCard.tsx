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
      className={`relative w-26 h-[146px] sm:w-[166px] sm:h-[250px] bg-white rounded-lg sm:rounded-xl shadow-lg border border-gray-200 flex flex-col items-center justify-center select-none ${colorClass}`}
    >
      <div className="absolute top-1 left-1 sm:top-2 sm:left-2 flex flex-col items-center leading-none">
        <span className="font-bold text-xl sm:text-2xl">{rank}</span>
        <SuitIcon className="w-4 h-4 sm:w-6 sm:h-6" fill="currentColor" />
      </div>
      
      <SuitIcon className="w-12 h-12 sm:w-24 sm:h-24" fill="currentColor" />

      <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 flex flex-col items-center leading-none rotate-180">
        <span className="font-bold text-xl sm:text-2xl">{rank}</span>
        <SuitIcon className="w-4 h-4 sm:w-6 sm:h-6" fill="currentColor" />
      </div>
    </motion.div>
  );
}
