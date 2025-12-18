import React, { ReactNode, useState } from 'react';
import Button from '../ui/button';
import { cn } from '@/utilts/cn';

interface TabsProps<T> {
  tabs: T[];
  onChange: (tab: T) => void;
  defaultIndex?: number;
  className?: string;
  icons?: ReactNode[];
}

const Tabs = <T extends string>({ tabs, onChange, defaultIndex, className }: TabsProps<T>) => {
  const [activeTab, setActiveTab] = useState<T>(tabs[defaultIndex || 0]);

  const handleTabClick = (tab: T) => {
    setActiveTab(tab);
    onChange(tab);
  };

  return (
    <div className='flex flex-start gap-3 max-small-mobile:justify-between max-small-mobile:w-full max-small-mobile:mx-2 border-b-[1px] text-[#EAD09580] w-full'>
      {tabs.map((tab) => (
        <div key={tab}>
          <Button
            key={tab}
            onClick={() => handleTabClick(tab)}
            ghost={activeTab !== tab}
            className={cn(className, 'max-small-mobile:py-[9px] max-small-mobile:px-[8.5px]', {
              'border-b-[#EAD095]!': activeTab === tab,
            })}
          >
            <div className='flex gap-2'>{tab}</div>
          </Button>
          {activeTab === tab ? <div className='w-full h-0.5 bg-[#EAD095]' /> : null}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
