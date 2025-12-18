import { cn } from '@/utilts/cn';
import { FC } from 'react';

interface MenuItem {
  label: string;
  link: string;
}

interface FooterMenuProps {
  items: MenuItem[];
  className?: string;
  title?: string;
}

export const FooterMenu: FC<FooterMenuProps> = ({ items, className, title }) => {
  return (
    <div className={cn('flex flex-col gap-3.5 max-small-mobile:gap-2 ', className)}>
      {title && (
        <p className='text-[16px] text-[#EAD095] font-medium mb-4 max-small-mobile:mb-1'>{title}</p>
      )}
      {items.map((item) => (
        <p key={item.label} className='font-light text-[14px] tracking-[-0.15px] text-white'>
          {item.label}
        </p>
      ))}
    </div>
  );
};
