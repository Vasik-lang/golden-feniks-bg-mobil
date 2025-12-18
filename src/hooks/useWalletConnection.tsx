import {WalletContext} from "@/contexts/walletContext";
import {useContext} from "react";

export const useWalletConnection = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
