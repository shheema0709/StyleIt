import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useStyle } from '../context/StyleContext';

export default function Toast() {
  const { toastMessage } = useStyle();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-[#322B26] bg-[#171412] px-5 py-3 text-xs font-medium text-[#FAF8F5] shadow-xl"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#DFB889]" />
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
