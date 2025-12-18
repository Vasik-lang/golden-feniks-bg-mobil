import { AuthScreen } from '@/screens/auth';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Auth',
  description: 'Auth',
};

export default function Auth() {
  return <AuthScreen />;
}
