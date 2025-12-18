'use client';

import { forwardRef } from 'react';
import { InputProps } from './types';
import { cn } from '@/utilts/cn';

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      className,
      error,
      leftIcon,
      rightIcon,
      tip,
      containerClassName,
      inputWrapperClassName,
      children,
      borderError,
      ...props
    },
    ref,
  ) => {
    return (
      <div className={cn('flex flex-col w-full', containerClassName)}>
        {!!label && <p className='mb-2 text-[14px] font-light text-white'>{label}</p>}
        <div
          className={cn(
            'relative bg-[#FFFFFFCC] text-[#000000] rounded-sm',
            (error || borderError) && 'border border-[#E64646] bg-[#FAEBEBCC]',
            inputWrapperClassName,
          )}
        >
          {leftIcon && (
            <div
              className={cn('absolute left-3 top-1/2 -translate-y-1/2 text-white', {
                'text-black': props.value,
              })}
            >
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            className={cn(
              'w-full h-10 container-card px-3 py-2.5 rounded-lg  bg-transparent outline-none',
              'disabled:cursor-not-allowed',
              leftIcon && 'pl-[42px]',
              tip && 'pr-12',
              className,
            )}
            {...props}
          />

          {rightIcon && (
            <div
              className={cn('absolute right-3 top-1/2 -translate-y-1/2', {
                'text-black': props.value,
              })}
            >
              {rightIcon}
            </div>
          )}

          {children && <div className='absolute right-3 top-1/2 -translate-y-1/2'>{children}</div>}
        </div>

        {error && <p className='text-[14px] font-light text-[#E64646] mt-2 '>{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';

export default Input;
