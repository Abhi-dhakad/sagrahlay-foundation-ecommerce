import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { POLICIES } from '../data/products';
import { PolicyKey } from '../types/store';

interface PolicyModalProps {
  policyKey: PolicyKey | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyKey, onClose }) => {
  if (!policyKey) return null;
  const policy = POLICIES[policyKey];

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F291C]/65 backdrop-blur-sm overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={policy.title}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-xl bg-[#F8F3E8] border border-[#183D2B]/15 shadow-2xl my-auto"
        >
          <div className="px-6 py-5 border-b border-[#183D2B]/12 flex items-center justify-between bg-[#FDFBF7]">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#183D2B]">{policy.title}</h2>
              <p className="text-xs text-[#795438]">Last updated {policy.updated}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close policy dialog"
              className="w-10 h-10 flex items-center justify-center text-[#183D2B] hover:bg-[#183D2B]/8 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-5 max-h-[70vh] overflow-y-auto">
            {policy.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="font-serif text-lg font-semibold text-[#183D2B] mb-1.5">
                  {section.heading}
                </h3>
                <p className="text-sm text-[#4D5E53] leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
