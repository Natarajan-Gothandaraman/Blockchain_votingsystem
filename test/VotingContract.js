const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("VotingContract", function () {
  async function deployFixture() {
    const [owner, voter1, voter2] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("VotingContract");
    const contract = await Factory.deploy();
    await contract.waitForDeployment();
    return { contract, owner, voter1, voter2 };
  }

  it("adds candidates and returns list", async function () {
    const { contract } = await deployFixture();
    await (await contract.representate("Alice", 30, "ID1")).wait();
    await (await contract.representate("Bob", 40, "ID2")).wait();
    const list = await contract.getCandidates();
    expect(list).to.deep.equal(["Alice", "Bob"]);
  });

  it("allows only one vote per address", async function () {
    const { contract, voter1 } = await deployFixture();
    await (await contract.representate("Alice", 30, "ID1")).wait();
    await (await contract.connect(voter1).vote("Alice")).wait();
    await expect(contract.connect(voter1).vote("Alice")).to.be.revertedWith("Voter has already voted.");
  });

  it("computes the correct winner", async function () {
    const { contract, voter1, voter2 } = await deployFixture();
    await (await contract.representate("Alice", 30, "ID1")).wait();
    await (await contract.representate("Bob", 40, "ID2")).wait();
    await (await contract.connect(voter1).vote("Alice")).wait();
    await (await contract.connect(voter2).vote("Alice")).wait();
    const w = await contract.winner();
    expect(w).to.equal("Alice");
  });
});
