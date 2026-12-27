'use client'

import type { DaoSource, Proposal, TxStep } from '@/lib/dao'
import { shortAddress } from '@/lib/dao'
import { createSandbox } from '@/lib/sandbox'
import { getEthereum } from '@/lib/wallet'
import { useCallback, useEffect, useRef, useState } from 'react'
import ProposalForm from './ProposalForm'
import ProposalRow from './ProposalRow'

type Mode = 'checking' | 'chain' | 'sandbox' | 'offline'
type Notice = { tone: 'ok' | 'warn'; text: string } | null

const STEP_LABEL: Record<TxStep, string> = {
  wallet: 'Confirm in wallet',
  block: 'Waiting for the block',
}

const loadChain = () => import('@/lib/chain')
const nowInSeconds = () => Math.floor(Date.now() / 1000)

export default function Board() {
  const [mode, setMode] = useState<Mode>('checking')
  const [deployedAt, setDeployedAt] = useState<string | null>(null)
  const [noContract, setNoContract] = useState(false)
  const [account, setAccount] = useState<string | null>(null)
  const [proposals, setProposals] = useState<Proposal[] | null>(null)
  const [busy, setBusy] = useState<{ id: number | 'new'; label: string } | null>(null)
  const [notice, setNotice] = useState<Notice>(null)
  const [now, setNow] = useState(0)
  const sandbox = useRef<DaoSource | null>(null)

  const getSource = useCallback(async (which: Mode): Promise<DaoSource> => {
    if (which === 'chain') return (await loadChain()).chainSource
    return (sandbox.current ??= createSandbox())
  }, [])

  const open = useCallback(async (which: 'chain' | 'sandbox', wallet: string | null) => {
    const list = await (await getSource(which)).list(wallet)
    setNow(nowInSeconds())
    setProposals(list)
    setMode(which)
  }, [getSource])

  const connect = useCallback(async () => {
    try {
      const chain = await loadChain()
      const deployed = await chain.isDeployed()
      setNoContract(!deployed)
      if (deployed) {
        setDeployedAt(chain.contractAddress)
        const accounts = (await getEthereum()?.request({ method: 'eth_accounts' })) as string[] | undefined
        const wallet = accounts?.[0] ?? null
        setAccount(wallet)
        await open('chain', wallet)
      } else {
        await open('sandbox', null)
      }
    } catch (err) {
      console.error(err)
      setMode('offline')
    }
  }, [open])

  useEffect(() => {
    // The network is the external system here; state is only set after it answers.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void connect()
    const clock = setInterval(() => setNow(nowInSeconds()), 60_000)
    return () => clearInterval(clock)
  }, [connect])

  useEffect(() => {
    const ethereum = getEthereum()
    if (mode !== 'chain' || !ethereum) return
    const onAccounts = (accounts: string[]) => {
      setAccount(accounts[0] ?? null)
      void open('chain', accounts[0] ?? null)
    }
    ethereum.on('accountsChanged', onAccounts)
    return () => ethereum.removeListener('accountsChanged', onAccounts)
  }, [mode, open])

  async function requestAccount(): Promise<string | null> {
    const ethereum = getEthereum()
    if (!ethereum) {
      setNotice({ tone: 'warn', text: 'No wallet found in this browser. Install MetaMask, or try the demo board.' })
      return null
    }
    const accounts = (await ethereum.request({ method: 'eth_requestAccounts' })) as string[]
    setAccount(accounts[0] ?? null)
    return accounts[0] ?? null
  }

  async function connectWallet() {
    setNotice(null)
    try {
      const wallet = await requestAccount()
      if (wallet) await open('chain', wallet)
    } catch (err) {
      setNotice({ tone: 'warn', text: (await loadChain()).explainError(err) })
    }
  }

  async function run(id: number | 'new', done: string, action: (source: DaoSource, onStep: (step: TxStep) => void) => Promise<void>) {
    const which = mode === 'chain' ? 'chain' : 'sandbox'
    setNotice(null)
    setBusy({ id, label: 'One moment' })
    try {
      const wallet = which === 'chain' ? (account ?? (await requestAccount())) : null
      if (which === 'chain' && !wallet) return false
      await action(await getSource(which), (step) => setBusy({ id, label: STEP_LABEL[step] }))
      await open(which, wallet)
      setNotice({ tone: 'ok', text: done })
      return true
    } catch (err) {
      console.error(err)
      setNotice({ tone: 'warn', text: (await loadChain()).explainError(err) })
      return false
    } finally {
      setBusy(null)
    }
  }

  const switchTo = (which: 'chain' | 'sandbox') => {
    setNotice(null)
    void open(which, account).catch(() => setMode('offline'))
  }

  const isDemo = mode === 'sandbox'
  // Not true for a visitor who opens the demo from the live board or while Sepolia is unreachable.
  const walletOff = isDemo && noContract
  const openCount = proposals?.filter((proposal) => proposal.deadline > now).length ?? 0

  return (
    <>
      <header className="top">
        <span className="brand">
          <svg viewBox="0 0 58 48" width="34" height="28" aria-hidden="true">
            <path d="M10 5v38M21 4v39M32 6v37M43 5v38M2 36 54 11" className="stroke" />
          </svg>
          DAO board
        </span>
        <span className="network">
          {mode === 'checking' && 'Checking Sepolia'}
          {mode === 'chain' && 'Live on Sepolia'}
          {mode === 'offline' && 'Sepolia not reachable'}
          {isDemo && 'Demo board'}
        </span>
        {mode === 'chain' &&
          (account ? <code className="account" title={account}>{shortAddress(account)}</code> : (
            <button className="button" onClick={connectWallet}>Connect wallet</button>
          ))}
        {walletOff && <button className="button off" disabled aria-describedby="wallet-off">Wallet off for now</button>}
      </header>

      <main id="board">
        <section className="intro">
          <h1>One wallet, one vote, seven days.</h1>
          <p>
            Anyone can put a proposal on the board. Each wallet can add one mark to it. After a week the count is final,
            and nobody can rub it out.
          </p>

          {isDemo && (
            <p className="sandbox" role="note">
              <strong>This is a demo.</strong>{' '}
              {walletOff && <><span id="wallet-off">Connecting a wallet is turned off for now.</span>{' '}</>}
              The proposals are samples and your marks stay in this tab. Nothing is sent to a blockchain.
              {deployedAt && <button className="link" onClick={() => switchTo('chain')}>Back to the live board</button>}
            </p>
          )}

          <ProposalForm
            busyLabel={busy?.id === 'new' ? busy.label : null}
            onSubmit={(description) => run('new', 'Your proposal is on the board.', (source, onStep) => source.create(description, onStep))}
          />

          {mode === 'chain' && !account && (
            <p className="hint">
              No wallet? <button className="link" onClick={() => switchTo('sandbox')}>Try the demo board</button>
            </p>
          )}
        </section>

        <section className="list" aria-labelledby="list-title">
          <div className="list-head">
            <h2 id="list-title">On the board</h2>
            {proposals && <span>{openCount} open, {proposals.length - openCount} closed</span>}
          </div>

          <p className={`notice ${notice?.tone ?? ''}`} role="status">{notice?.text}</p>

          {mode === 'checking' && (
            <ul className="rows" aria-hidden="true">
              {[0, 1, 2].map((n) => <li key={n} className="row ghost"><span /><div><i /><i /></div></li>)}
            </ul>
          )}

          {mode === 'offline' && (
            <div className="empty">
              <h3>We couldn&apos;t reach Sepolia.</h3>
              <p>The board is stored there, so there is nothing to show until it answers.</p>
              <p className="empty-actions">
                <button className="button solid" onClick={() => { setMode('checking'); void connect() }}>Try again</button>
                <button className="link" onClick={() => switchTo('sandbox')}>Open the demo board</button>
              </p>
            </div>
          )}

          {proposals && mode !== 'offline' && mode !== 'checking' && (proposals.length === 0 ? (
            <div className="empty">
              <h3>The board is clean.</h3>
              <p>Write the first proposal and it stays open for seven days.</p>
            </div>
          ) : (
            <ul className="rows">
              {proposals.map((proposal) => (
                <ProposalRow
                  key={`${mode}-${proposal.id}`}
                  proposal={proposal}
                  now={now}
                  disabled={busy !== null}
                  busyLabel={busy?.id === proposal.id ? busy.label : null}
                  onVote={() => run(proposal.id, `Your mark is on proposal ${proposal.id}.`, (source, onStep) => source.vote(proposal.id, onStep))}
                />
              ))}
            </ul>
          ))}
        </section>
      </main>

      <footer className="ledge">
        <span>Solidity contract, Next.js and ethers.js. Built by Ahmet Arif Özer for Alchemy University, January 2026.</span>
        {deployedAt && (
          <a href={`https://sepolia.etherscan.io/address/${deployedAt}`} target="_blank" rel="noreferrer">
            Contract {shortAddress(deployedAt)}
          </a>
        )}
      </footer>
    </>
  )
}
