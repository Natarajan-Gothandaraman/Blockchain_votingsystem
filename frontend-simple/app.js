import { CONTRACT_ADDRESS, CONTRACT_ABI } from './contractInfo.js';

let provider, signer, contract;

async function connectWallet() {
  if (!window.ethereum) {
    alert("MetaMask not found. Please install it.");
    return;
  }
  await window.ethereum.request({ method: 'eth_requestAccounts' });
  provider = new window.ethers.providers.Web3Provider(window.ethereum);
  signer = provider.getSigner();
  document.getElementById('account').textContent = "Connected: " + await signer.getAddress();
  contract = new window.ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
}

async function addCandidate() {
  const name = document.getElementById('name').value.trim();
  const age = parseInt(document.getElementById('age').value, 10);
  const cid = document.getElementById('cid').value.trim();
  if (!name || !cid || isNaN(age)) { alert("Fill all fields."); return; }
  try {
    const tx = await contract.addCandidate(name, age, cid);  // ✅ updated
    document.getElementById('addStatus').textContent = "Submitting tx... " + tx.hash;
    await tx.wait();
    document.getElementById('addStatus').textContent = "Candidate added.";
  } catch (e) {
    document.getElementById('addStatus').textContent = e?.reason || e?.message || String(e);
  }
}

async function loadCandidates() {
  try {
    const count = await contract.candidatesCount();   // ✅ updated
    const ul = document.getElementById('list');
    ul.innerHTML = '';
    for (let i = 1; i <= count; i++) {
      const c = await contract.getCandidate(i); // ✅ returns tuple
      const li = document.createElement('li');
      li.textContent = `#${c[0]} - ${c[1]} (Age: ${c[2]}, ID: ${c[3]}, Votes: ${c[4]})`;
      ul.appendChild(li);
    }
  } catch (e) {
    alert(e?.reason || e?.message || String(e));
  }
}

async function vote() {
  const id = parseInt(document.getElementById('voteId').value, 10); // ✅ use candidateId (number)
  if (isNaN(id)) { alert("Enter candidate ID to vote."); return; }
  try {
    const tx = await contract.vote(id);  // ✅ updated
    document.getElementById('voteStatus').textContent = "Submitting tx... " + tx.hash;
    await tx.wait();
    document.getElementById('voteStatus').textContent = "Voted for candidate #" + id;
  } catch (e) {
    document.getElementById('voteStatus').textContent = e?.reason || e?.message || String(e);
  }
}

async function getWinner() {
  try {
    let count = await contract.candidatesCount();
    let maxVotes = -1;
    let winner = "";
    for (let i = 1; i <= count; i++) {
      const c = await contract.getCandidate(i);
      if (parseInt(c[4]) > maxVotes) {
        maxVotes = parseInt(c[4]);
        winner = c[1]; // candidate name
      }
    }
    document.getElementById('winner').textContent = "Winner: " + winner;
  } catch (e) {
    alert(e?.reason || e?.message || String(e));
  }
}

document.getElementById('connect').addEventListener('click', connectWallet);
document.getElementById('add').addEventListener('click', addCandidate);
document.getElementById('load').addEventListener('click', loadCandidates);
document.getElementById('voteBtn').addEventListener('click', vote);
document.getElementById('winnerBtn').addEventListener('click', getWinner);