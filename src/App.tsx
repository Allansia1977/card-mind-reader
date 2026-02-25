import { useState } from 'react';
import { PlayingCard } from './components/PlayingCard';
import { motion } from 'motion/react';

type Suit = 'clubs' | 'diamonds' | 'hearts' | 'spades';

interface CardData {
  id: string;
  rank: string;
  suit: Suit;
}

const cards: CardData[] = [
  { id: '2c', rank: '2', suit: 'clubs' },
  { id: 'jh', rank: 'J', suit: 'hearts' },
  { id: '9c', rank: '9', suit: 'clubs' },
  { id: '6d', rank: '6', suit: 'diamonds' },
  { id: '3s', rank: '3', suit: 'spades' },
  { id: 'jd', rank: 'J', suit: 'diamonds' },
  { id: 'qs', rank: 'Q', suit: 'spades' },
  { id: 'ah', rank: 'A', suit: 'hearts' },
  { id: '5s', rank: '5', suit: 'spades' },
];

export default function App() {
  const [step, setStep] = useState(0);

  const isVisible = (cardId: string) => {
    if (step >= 1 && cardId === '2c') return false;
    if (step >= 2 && (cardId === '9c' || cardId === 'qs')) return false;
    if (step >= 3 && cardId === 'jh') return false;
    if (step >= 4 && (cardId === '6d' || cardId === 'jd')) return false;
    if (step >= 5 && (cardId === '3s' || cardId === '5s')) return false;
    return true;
  };

  const handleVanish = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const handleReset = () => {
    setStep(0);
  };

  return (
    <div className="h-screen w-full bg-slate-900 flex flex-col items-center justify-center p-2 sm:p-4 overflow-hidden">
      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-8 tracking-wider text-center">Allan Mind Reader</h1>
      
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-8 max-w-full">
        {cards.map((card) => (
          <div key={card.id} className="flex justify-center">
            <PlayingCard
              rank={card.rank}
              suit={card.suit}
              isVisible={isVisible(card.id)}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-2 sm:gap-4 mt-auto sm:mt-0">
        {step < 5 && (
          <>
            <img 
              src="https://www.dlink.com.sg/cdn/shop/files/D-Link_logo_in_white.png" 
              alt="D-Link Logo" 
              className="h-6 sm:h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="text-indigo-400 font-medium text-sm sm:text-base animate-pulse">
              I can read D-Linker Mind!
            </p>
          </>
        )}
        <div className="flex gap-4">
          {step < 5 ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleVanish}
              className="px-6 py-2 sm:px-8 sm:py-3 bg-indigo-600 text-white font-bold rounded-full shadow-lg hover:bg-indigo-500 transition-colors cursor-pointer text-sm sm:text-base"
            >
              Vanish
            </motion.button>
          ) : (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReset}
              className="px-6 py-2 sm:px-8 sm:py-3 bg-emerald-600 text-white font-bold rounded-full shadow-lg hover:bg-emerald-500 transition-colors cursor-pointer text-sm sm:text-base"
            >
              Play Again
            </motion.button>
          )}
        </div>
      </div>
      
      <p className="mt-4 sm:mt-8 text-slate-500 text-xs sm:text-sm mb-4 sm:mb-0">
        Tap "Vanish" to see the magic happen.
      </p>
    </div>
  );
}
