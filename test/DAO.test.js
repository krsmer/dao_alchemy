const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('DAO Contract', function () {
  let dao;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const DAO = await ethers.getContractFactory('DAO');
    dao = await DAO.deploy();
    await dao.waitForDeployment();
  });

  describe('Proposal Creation', function () {
    it('Should create a new proposal', async function () {
      await dao.createProposal('Test Proposal');
      const proposal = await dao.getProposal(1);
      expect(proposal.description).to.equal('Test Proposal');
      expect(proposal.voteCount).to.equal(0);
    });

    it('Should increment proposal count', async function () {
      await dao.createProposal('Proposal 1');
      await dao.createProposal('Proposal 2');
      expect(await dao.proposalCount()).to.equal(2);
    });
  });

  describe('Voting', function () {
    beforeEach(async function () {
      await dao.createProposal('Test Proposal');
    });

    it('Should allow voting on a proposal', async function () {
      await dao.connect(addr1).vote(1);
      const proposal = await dao.getProposal(1);
      expect(proposal.voteCount).to.equal(1);
    });

    it('Should prevent double voting', async function () {
      await dao.connect(addr1).vote(1);
      await expect(dao.connect(addr1).vote(1)).to.be.revertedWith('Already voted');
    });

    it('Should track who has voted', async function () {
      await dao.connect(addr1).vote(1);
      expect(await dao.hasVoted(1, addr1.address)).to.equal(true);
      expect(await dao.hasVoted(1, addr2.address)).to.equal(false);
    });
  });
});
