'use client';
import { ReactNode, useEffect } from 'react';
import ReactDOM from 'react-dom';

import clsx from 'clsx';

export type ModalProps = {
  children: ReactNode;
  onClose?: () => void;
  className?: string;
};

const createModalRoot = () => {
  const modalDiv = document.createElement('div');
  modalDiv.id = 'modal-root';
  document.body.appendChild(modalDiv);
  return modalDiv;
}

const modalRoot =
  typeof window !== 'undefined' ? document.getElementById('modal-root') || createModalRoot() : null;

export const Modal = ({ children, onClose, className = '' }: ModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
      <div className={clsx(' !p-0 relative', className)}>{children}</div>
    </div>,
    modalRoot,
  );
};
