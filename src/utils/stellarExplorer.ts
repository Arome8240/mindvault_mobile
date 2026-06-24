import { Linking } from "react-native";

export type StellarNetwork = "testnet" | "public";

const EXPLORER_BASE_URLS = {
  testnet: "https://stellar.expert/explorer/testnet",
  public: "https://stellar.expert/explorer/public",
};

/**
 * Get the Stellar Expert explorer URL for an account
 */
export function getAccountExplorerUrl(
  walletAddress: string,
  network: StellarNetwork = "testnet"
): string {
  return `${EXPLORER_BASE_URLS[network]}/account/${walletAddress}`;
}

/**
 * Get the Stellar Expert explorer URL for a transaction
 */
export function getTxExplorerUrl(
  txHash: string,
  network: StellarNetwork = "testnet"
): string {
  return `${EXPLORER_BASE_URLS[network]}/tx/${txHash}`;
}

/**
 * Open an account page in the browser
 */
export async function openAccountInExplorer(
  walletAddress: string,
  network: StellarNetwork = "testnet"
): Promise<boolean> {
  const url = getAccountExplorerUrl(walletAddress, network);
  const supported = await Linking.canOpenURL(url);
  if (supported) {
    await Linking.openURL(url);
    return true;
  }
  return false;
}

/**
 * Open a transaction page in the browser
 */
export async function openTxInExplorer(
  txHash: string,
  network: StellarNetwork = "testnet"
): Promise<boolean> {
  const url = getTxExplorerUrl(txHash, network);
  const supported = await Linking.canOpenURL(url);
  if (supported) {
    await Linking.openURL(url);
    return true;
  }
  return false;
}
