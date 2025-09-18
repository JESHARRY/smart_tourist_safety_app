const { expect } = require('chai');

describe('TouristIDManager', function () {
  it('mints and verifies tourist', async function () {
    const Contract = await ethers.getContractFactory('TouristIDManager');
    const contract = await Contract.deploy();
    await contract.waitForDeployment();

    const [owner, user] = await ethers.getSigners();
    const kycHash = ethers.keccak256(ethers.toUtf8Bytes('sample'));
    const uri = 'ipfs://itinerary.json';
    const validUntil = Math.floor(Date.now() / 1000) + 3600;
    const tx = await contract.mintTourist(user.address, kycHash, uri, validUntil);
    await tx.wait();

    const result = await contract.verifyTourist(1);
    expect(result[0]).to.equal(user.address);
    expect(result[1]).to.equal(kycHash);
    expect(result[2]).to.equal(uri);
    expect(result[3]).to.equal(BigInt(validUntil));
    expect(result[4]).to.equal(true);
  });
});


