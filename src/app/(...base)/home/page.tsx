
import { HomeScreen } from '@/screens/home';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home',
  description: 'Home',
};

export default function Home() {
  return <HomeScreen />;
}
