const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const VotingContract = await hre.ethers.getContractFactory("VotingContract");
  const voting = await VotingContract.deploy();
  await voting.waitForDeployment();
  const address = await voting.getAddress();
  console.log(`VotingContract deployed to: ${address}`);

  // Write ABI + address for the simple frontend
  const artifactPath = path.join(__dirname, "..", "artifacts", "contracts", "VotingContract.sol", "VotingContract.json");
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  const outDir = path.join(__dirname, "..", "frontend-simple");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, "contractInfo.js"),
    `const CONTRACT_ADDRESS = "${address}";
const CONTRACT_ABI = ${JSON.stringify(artifact.abi, null, 2)};
export { CONTRACT_ADDRESS, CONTRACT_ABI };`
  );
  console.log("ABI + address written to frontend-simple/contractInfo.js");
}

main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
