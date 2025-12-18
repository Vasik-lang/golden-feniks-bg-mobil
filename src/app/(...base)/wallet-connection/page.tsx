import {WalletConnection} from "@/screens/wallet-connection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wallet Connection",
  description: "Подключение кошелька",
};

export default function Wallet() {
  return <WalletConnection />;
}
