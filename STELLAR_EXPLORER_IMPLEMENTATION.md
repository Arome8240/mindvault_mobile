# Stellar Explorer Integration

## Overview

This implementation adds deep linking to Stellar Expert explorer from the mobile app, allowing users to view account and transaction details in their browser.

## What's Implemented

### 1. Stellar Explorer Utilities (`src/utils/stellarExplorer.ts`)

A comprehensive utility module for Stellar Expert integration:

**Functions:**
- `getAccountExplorerUrl(walletAddress, network)` - Generate account URL
- `getTxExplorerUrl(txHash, network)` - Generate transaction URL
- `openAccountInExplorer(walletAddress, network)` - Open account in browser
- `openTxInExplorer(txHash, network)` - Open transaction in browser

**Network Support:**
- Automatically uses correct base URL for testnet or public network
- Defaults to testnet when network is unknown
- Testnet: `https://stellar.expert/explorer/testnet`
- Public: `https://stellar.expert/explorer/public`

### 2. Resource Type Update (`src/types.ts`)

Added optional `onchainNetwork` field to Resource interface:
```typescript
onchainNetwork?: "testnet" | "public";
```

This field allows the app to determine which Stellar network the resource is registered on, ensuring links open the correct explorer environment.

### 3. Enhanced ResourceCard (`src/components/ResourceCard.tsx`)

**Owner Address - Now Tappable:**
- Displays shortened wallet address as a clickable link
- Tapping opens the account page in Stellar Expert
- Styled with underline and primary color to indicate interactivity

**Transaction Hash - Interactive Badge:**
- When resource is registered (`onchainStatus === "registered"`) and has a tx hash
- Badge becomes pressable with arrow indicator (→)
- Tapping opens the transaction page in Stellar Expert

**Error Handling:**
- Uses optional `onError` callback to show toast notifications
- Gracefully handles cases where browser cannot be opened

### 4. App Integration (`App.tsx`)

Updated to pass `onError` callback to ResourceCard, enabling error toasts when explorer links fail to open.

## User Experience

### Tapping Owner Address

1. User sees: `Owner: GAB12C...DE45`
2. Owner address appears as an underlined link in primary color
3. User taps the address
4. Browser opens to: `https://stellar.expert/explorer/testnet/account/GAB12C...DE45`
5. User can view account balance, transactions, and activity

### Tapping Transaction Badge

1. Resource has `onchainStatus: "registered"` and `onchainTxHash`
2. Badge shows: `registered →` (arrow indicates it's tappable)
3. User taps the badge
4. Browser opens to: `https://stellar.expert/explorer/testnet/tx/{hash}`
5. User can view transaction details, operations, and effects

### Network Detection

The implementation uses the `onchainNetwork` field from the resource data:
- If `onchainNetwork: "public"` → Opens public network explorer
- If `onchainNetwork: "testnet"` → Opens testnet explorer
- If field is missing → Defaults to testnet

## API Contract

The backend should include the network information in resource responses:

```json
{
  "id": "resource-123",
  "walletAddress": "GABCD...",
  "onchainStatus": "registered",
  "onchainTxHash": "abc123...",
  "onchainNetwork": "testnet"
}
```

## Visual Indicators

### Owner Link
- Color: Primary blue (`colors.primary`)
- Text decoration: Underline
- Maintains existing caption font size

### Transaction Badge
- When tappable: Shows arrow (→) after status text
- Same styling as other badges (background + text color)
- Interactive feedback on press

## Testing

### Test Owner Link
1. Open app and view any resource
2. Tap on the shortened wallet address
3. Browser should open to Stellar Expert account page

### Test Transaction Link
1. Find a resource with `registered` status
2. Look for arrow (→) on the badge
3. Tap the badge
4. Browser should open to Stellar Expert transaction page

### Test Error Handling
1. Disable network connectivity
2. Try tapping owner or tx badge
3. Toast should appear: "Failed to open Stellar Explorer"

### Test Network Selection
- Resources with `onchainNetwork: "public"` → Should open public explorer
- Resources with `onchainNetwork: "testnet"` → Should open testnet explorer
- Resources without network field → Should default to testnet

## Acceptance Criteria Status

✅ Tapping owner opens account page in browser  
✅ Tapping tx hash opens tx page  
✅ Uses correct testnet/public base when network is known  

## Browser Compatibility

The implementation uses React Native's `Linking` API which:
- Works on iOS (opens in Safari by default)
- Works on Android (opens in default browser)
- Checks URL support before attempting to open
- Returns boolean indicating success/failure

## Future Enhancements

Potential improvements for future iterations:

1. **In-app Browser** - Use `expo-web-browser` for in-app viewing
2. **Long Press Menu** - Copy address/hash on long press
3. **Network Badge** - Show testnet/public indicator on card
4. **Recent Links** - Track recently viewed accounts/transactions
5. **QR Code** - Generate QR codes for addresses
6. **Network Auto-Detection** - Infer network from address format

## Resources

- [Stellar Expert](https://stellar.expert/)
- [Stellar Expert API](https://stellar.expert/openapi.html)
- [React Native Linking](https://reactnative.dev/docs/linking)
- [Stellar Network Passphrases](https://developers.stellar.org/docs/fundamentals-and-concepts/stellar-data-structures/networks)
