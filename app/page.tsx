"use client";
import { useAccount, useBalance } from 'wagmi';
import { baseSepolia } from 'wagmi/chains';
import { Wallet } from "@coinbase/onchainkit/wallet";
import styles from "./page.module.css";

export default function Home() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({
    address,
    chainId: baseSepolia.id,
  });

  return (
    <div className={styles.container}>
      <header className={styles.headerWrapper}>
        <div className={styles.walletContainer}>
          {isConnected && address && (
            <div className={styles.balance}>
              {balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : 'Loading...'}
            </div>
          )}
          <Wallet />
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.content}>
          <h1 className={styles.heading}>Welcome to Base DApp</h1>
          <p className={styles.text}>Connect your wallet to interact with the Base blockchain</p>
          
          {isConnected ? (
            <div className={styles.connectedInfo}>
              <p className={styles.text}>Connected: {`${address?.slice(0, 6)}...${address?.slice(-4)}`}</p>
              <p className={styles.text}>Network: Base Sepolia</p>
              <p className={styles.text}>Balance: {balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : 'Loading...'}</p>
            </div>
          ) : (
            <p className={styles.text}>Please connect your wallet to interact with the app</p>
          )}
        </div>
      </main>
    </div>
  );
}
