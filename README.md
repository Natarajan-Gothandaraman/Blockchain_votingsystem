# VotingContract – Hardhat Project (Step-by-step)

This project wires your **VotingContract** into a runnable Hardhat workspace with a tiny HTML frontend.

## 0) Prerequisites
- Node.js 18+ and npm
- MetaMask browser extension
- (Optional for testnet) An RPC URL (e.g., Alchemy/Infura) and one account private key with test ETH

## 1) Install dependencies
```bash
npm install
```

## 2) Compile
```bash
npx hardhat compile
```

## 3) Run a local node (in a new terminal)
```bash
npx hardhat node
```

## 4) Deploy to local network
```bash
npm run deploy:local
```
This writes `frontend-simple/contractInfo.js` containing your deployed address + ABI.

## 5) Test the contract
```bash
npm test
```

## 6) Open the simple frontend
You can serve the static folder (for example):
```bash
npx http-server frontend-simple -p 8080
```
Then open http://localhost:8080 in your browser, connect MetaMask to **Localhost 8545**, and interact.

> If you don't have `http-server`, install it globally: `npm i -g http-server` (or use any static server).

## 7) Deploy to Sepolia (optional)
1. Copy `.env.example` to `.env` and fill:
```
SEPOLIA_RPC_URL=
PRIVATE_KEY=
ETHERSCAN_API_KEY=
```
2. Deploy:
```bash
npm run deploy:sepolia
```

## Notes
- Your contract prevents double voting by scanning an array – fine for demos, but expensive at scale. Consider a `mapping(address => bool)`.
- Candidate names are not de-duplicated; two identical names can be added.
- `getVoteResult()` returns a big string; for dapps, prefer reading `getCandidates()` and `getCandidateVotes(name)` per item.
