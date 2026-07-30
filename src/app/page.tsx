import { WalletProvider } from '@/context/WalletContext';
import HomePage from '@/components/HomePage';

export default function Home() {
  return (
    <WalletProvider>
      <HomePage />
    </WalletProvider>
  );
}
