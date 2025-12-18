import { RegScreen } from '@/screens/reg';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Registration',
  description: 'Registration',
};

export default function Auth() {
  return <RegScreen />;
}
