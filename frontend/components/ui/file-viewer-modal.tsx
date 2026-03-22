"use client";

import { useEffect } from "react";
import { XIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FileViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  fileUrl: string;
}

export function FileViewerModal({ isOpen, onClose, fileUrl }: FileViewerModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const isImage = fileUrl.toLowerCase().match(/\.(jpeg|jpg|gif|png)$/i);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-12 bg-black/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full max-w-6xl max-h-full bg-black/50 rounded-xl overflow-hidden shadow-2xl flex items-center justify-center"
          >
            {isImage ? (
              <img src={fileUrl} alt="Document View" className="max-w-full max-h-full object-contain rounded-xl" />
            ) : (
              <iframe src={`${fileUrl}#toolbar=0`} className="w-full h-full border-none rounded-xl bg-white" title="Document Viewer" />
            )}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 rounded-full bg-black/80 border border-white/20 flex items-center justify-center hover:bg-white/20 text-white transition-all z-[300] backdrop-blur-md"
            >
              <XIcon className="w-6 h-6" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
