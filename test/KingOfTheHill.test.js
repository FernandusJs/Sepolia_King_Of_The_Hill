const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("KingOfTheHill", function () {
  let kingOfTheHill;
  let owner, addr1, addr2;
  const initialTribute = ethers.parseEther("1");

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const KingOfTheHill = await ethers.getContractFactory("KingOfTheHill");
    kingOfTheHill = await KingOfTheHill.deploy({ value: initialTribute });
    await kingOfTheHill.waitForDeployment();
  });

  it("Should set the deployer as initial king", async function () {
    expect(await kingOfTheHill.currentKing()).to.equal(owner.address);
    expect(await kingOfTheHill.currentTribute()).to.equal(initialTribute);
  });

  it("Should calculate next tribute correctly (20% increase)", async function () {
    const nextTribute = await kingOfTheHill.viewNextTribute();
    const expected = (initialTribute * 120n) / 100n;
    expect(nextTribute).to.equal(expected);
  });

  it("Should allow taking the crown with sufficient tribute", async function () {
    const nextTribute = await kingOfTheHill.viewNextTribute();
    
    await expect(
      kingOfTheHill.connect(addr1).takeTheCrown({ value: nextTribute })
    ).to.emit(kingOfTheHill, "NewKing")
      .withArgs(addr1.address, nextTribute, owner.address);

    expect(await kingOfTheHill.currentKing()).to.equal(addr1.address);
    expect(await kingOfTheHill.currentTribute()).to.equal(nextTribute);
  });

  it("Should reject tribute that is too low", async function () {
    const nextTribute = await kingOfTheHill.viewNextTribute();
    const lowTribute = nextTribute - ethers.parseEther("0.01");

    await expect(
      kingOfTheHill.connect(addr1).takeTheCrown({ value: lowTribute })
    ).to.be.revertedWith("Tribute too low");
  });

  it("Should prevent current king from taking crown again", async function () {
    const nextTribute = await kingOfTheHill.viewNextTribute();
    
    await expect(
      kingOfTheHill.connect(owner).takeTheCrown({ value: nextTribute })
    ).to.be.revertedWith("You are already the king");
  });

  it("Should pay previous king when crown is taken", async function () {
    const nextTribute = await kingOfTheHill.viewNextTribute();
    const ownerBalanceBefore = await ethers.provider.getBalance(owner.address);

    await kingOfTheHill.connect(addr1).takeTheCrown({ value: nextTribute });

    const ownerBalanceAfter = await ethers.provider.getBalance(owner.address);
    expect(ownerBalanceAfter - ownerBalanceBefore).to.equal(initialTribute);
  });
});