const hre = require('hardhat');

async function main() {
  console.log('Deploying DAO contract...');

  const DAO = await hre.ethers.getContractFactory('DAO');
  const dao = await DAO.deploy();

  await dao.waitForDeployment();

  const address = await dao.getAddress();
  console.log('DAO contract deployed to:', address);
  console.log('Save this address to your .env file as NEXT_PUBLIC_CONTRACT_ADDRESS');
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
