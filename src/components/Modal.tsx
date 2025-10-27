import React, {useEffect, useState} from 'react';
import {createPortal} from "react-dom";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({open, onClose, title, children}) => {
  const [isVisible, setVisible] = useState(false);
  const [isMounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      setVisible(true);
    } else {
      setVisible(false);
      const timer = setTimeout(() => setMounted(false), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  if (!isMounted) return null;

  return createPortal (
    <div className="fixed inset-0 z-10">

      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      >
      </div>

      {/* Modal */}
      <div className={`absolute bg-white left-1/2 top-1/4 -translate-x-1/2 rounded-xl shadow-xl min-w-100 w-fit h-fit p-5 transform transition-all duration-300 ease-out
        ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-1/4 scale-95"}
       `}>

        {/* Header */}
        <div className="flex justify-between">
          <div className="font-bold text-lg">{title}</div>
          <button
            className="font-bold text-gray-500 px-1.5 hover:text-black hover:bg-gray-300 transition cursor-pointer"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="h-[calc(100%-61px)]">
          <div className="pt-6">
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;