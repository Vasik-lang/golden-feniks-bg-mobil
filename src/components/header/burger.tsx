import { FC } from 'react';
import BurgerIcon from '@/assets/icons/header/burger.svg';
import TinCross from '@/assets/icons/header/tin-cross.svg';

interface IBurgerIconProps {
  isOpen: boolean;
  toogleOpen: () => void;
}

export const Burger: FC<IBurgerIconProps> = ({ isOpen, toogleOpen }) => {
  return !isOpen ? (
    <BurgerIcon
      className='text-[#EAD095] cursor-pointer'
      width={20}
      height={20}
      onClick={toogleOpen}
    />
  ) : (
    <TinCross
      className='text-[#EAD095] cursor-pointer'
      width={20}
      height={20}
      onClick={toogleOpen}
    />
  );
};
