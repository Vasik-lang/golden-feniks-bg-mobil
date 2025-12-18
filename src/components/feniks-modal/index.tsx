import { Modal } from '../ui/modal';
import CroosIcon from '@/assets/icons/system/cross.svg';

export type FeniksModalProps = {
  title: string;
  subtitle?: string;
  close: (isOpen: false) => void;
};

export const FeniksModal = ({ title, subtitle, close }: FeniksModalProps) => {
  return (
    <Modal>
      <div className='rounded-xs bg-[#F7EED8] pt-6 pb-6 pl-6 max-w-[344px] mx-4 border border-[#EAD095]'>
        <div className='flex items-center'>
          <div className='flex flex-col gap-4 w-[300px] mr-4'>
            <span className=' font-bold text-[20px] text-black'>{title}</span>
            {subtitle && <span className='text-black'>{subtitle}</span>}
          </div>
          <CroosIcon
            onClick={() => close(false)}
            width={20}
            height={20}
            className='mr-4 cursor-pointer text-black'
          />
        </div>
      </div>
    </Modal>
  );
};
