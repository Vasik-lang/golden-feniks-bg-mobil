import React, { InputHTMLAttributes, forwardRef } from 'react';
import CheckIcon from '@/assets/icons/system/check.svg';
import { cn } from '@/utilts/cn';

type CheckboxVariant = 'primary';
type CheckboxSize = 'sm' | 'md' | 'lg';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  error?: string;
  variant?: CheckboxVariant;
  size?: CheckboxSize;
  containerClassName?: string;
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      error,
      variant = 'primary',
      size = 'md',
      containerClassName = '',
      className = '',
      indeterminate = false,
      ...props
    },
    ref,
  ) => {
    const variantStyles = {
      primary: 'checked:border-transparent checked:bg-[#EAD095]',
    };

    const sizeStyles = {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
    };

    const textSizes = {
      sm: 'text-sm',
      md: 'text-[14px]',
      lg: 'text-lg',
    };

    return (
      <div className={cn('flex flex-col', containerClassName)}>
        <label className='flex items-center space-x-3 cursor-pointer group'>
          <div className='relative flex items-center'>
            <input
              type='checkbox'
              ref={ref}
              className={`
                peer
                cursor-pointer
                appearance-none
                rounded
                border border-gray-300
                transition-all
                duration-200
                hover:border-gray-400
                focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500
                disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-100
                ${variantStyles[variant]}
                ${sizeStyles[size]}
                ${className}
              `}
              {...props}
            />

            {!indeterminate && (
              <div className='absolute top-[50%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-black pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity'>
                <CheckIcon className='w-3.5 h-3.5' />
              </div>
            )}

            {indeterminate && (
              <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity'>
                <div
                  className={`bg-current ${
                    size === 'sm' ? 'h-1 w-2' : size === 'md' ? 'h-1 w-3' : 'h-1.5 w-4'
                  }`}
                />
              </div>
            )}
          </div>

          {label && (
            <p className={`font-normal ${textSizes[size]} group-hover:text-gray-500 text-white`}>{label}</p>
          )}
        </label>

        {error && <span className='text-red-500 text-sm mt-1'>{error}</span>}
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';
