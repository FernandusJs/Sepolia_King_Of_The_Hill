const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying KingOfTheHill contract to Sepolia...");
  
  // Initial tribute amount (0.01 ETH)
  const initialTribute = hre.ethers.parseEther("0.01");
  
  const KingOfTheHill = await hre.ethers.getContractFactory("KingOfTheHill");
  const kingOfTheHill = await KingOfTheHill.deploy({ value: initialTribute });
  
  await kingOfTheHill.waitForDeployment();
  
  const contractAddress = await kingOfTheHill.getAddress();
  
  console.log("✅ KingOfTheHill deployed to:", contractAddress);
  console.log("👑 Initial King:", await kingOfTheHill.currentKing());
  console.log("💰 Initial Tribute:", hre.ethers.formatEther(await kingOfTheHill.currentTribute()), "ETH");
  console.log("💎 Next Required Tribute:", hre.ethers.formatEther(await kingOfTheHill.viewNextTribute()), "ETH");
  
  console.log("\n⏳ Waiting for block confirmations...");
  await kingOfTheHill.deploymentTransaction().wait(5);
  
  console.log("\n📝 Verifying contract on Etherscan...");
  try {
    await hre.run("verify:verify", {
      address: contractAddress,
      constructorArguments: [],
    });
    console.log("✅ Contract verified!");
  } catch (error) {
    console.log("❌ Verification failed:", error.message);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });