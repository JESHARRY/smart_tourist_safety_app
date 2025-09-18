const hre = require('hardhat');

async function main() {
  const Contract = await hre.ethers.getContractFactory('TouristIDManager');
  const contract = await Contract.deploy();
  await contract.waitForDeployment();
  console.log('TouristIDManager deployed to:', await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});


