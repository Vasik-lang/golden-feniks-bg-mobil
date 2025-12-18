'use client';
import { cn } from '@/utilts/cn';
import React, { FC } from 'react';

export type TVariants = 'primary' | 'secondary';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  className?: string;
  variant?: TVariants;
  ghost?: boolean;
  blur?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
};

const Button: FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  ghost = false,
  blur = false,
  onClick,
  disabled,
}) => {
  const base =
    'text-[14px] roboto font-medium tracking-[-0.15px] focus:outline-none px-[18px]  rounded-sm cursor-pointer';

  const variants = {
    primary: 'bg-[#EAD095] text-black',
    secondary: 'bg-[#0C101480] border-eboniteVeil backdrop-blur-[100px]',
  };

  const ghostVariants = {
    primary: 'bg-transparent border-[#EAD095] border-1 text-[#EAD095]',
    secondary: '',
  };

  const blurClass = 'backdrop-blur-xs'

  const handleClick = () => {
    if (!onClick) return;
    onClick();
  };
  return (
    <button
      onClick={handleClick}
      className={cn('h-10', base, ghost ? ghostVariants[variant] : variants[variant], className, {
        'opacity-45 cursor-not-allowed': disabled,
      }, blur ? blurClass : '')}
    >
      {children}
    </button>
  );
};

export default Button;
