export interface Eip1193Provider {
  request(args: { method: string; params?: unknown[] }): Promise<unknown>
  on(event: string, listener: (value: string[]) => void): void
  removeListener(event: string, listener: (value: string[]) => void): void
}

declare global {
  interface Window {
    ethereum?: Eip1193Provider
  }
}

export function getEthereum() {
  return typeof window === 'undefined' ? undefined : window.ethereum
}
