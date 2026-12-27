// Opens a local page that deploys contracts/DAO.sol to Sepolia from MetaMask,
// so no private key has to be written to a file.
// Usage: npm run deploy:metamask
const http = require('node:http');
const hre = require('hardhat');

const PORT = 4180;
const SEPOLIA = '0xaa36a7';

const page = (bytecode) => `<!doctype html>
<html lang="tr"><meta charset="utf-8"><title>DAO sözleşmesini Sepolia'ya kur</title>
<meta name="viewport" content="width=device-width">
<style>
body{margin:0;min-height:100vh;display:grid;place-content:center;gap:1rem;padding:2rem;background:#1b3129;color:#eef1e6;font:1.125rem/1.5 system-ui}
h1{margin:0;font-size:2.25rem;line-height:1.1;max-width:22ch}p{margin:0;max-width:34rem;overflow-wrap:anywhere}
button{justify-self:start;padding:.75rem 1.25rem;border:0;border-radius:3px;background:#f3d36b;color:#1b3129;font:600 1.0625rem system-ui;cursor:pointer}
button:disabled{opacity:.6;cursor:progress}
</style>
<h1>DAO sözleşmesini Sepolia'ya kur</h1>
<p>MetaMask onay isteyecek. Sepolia bir test ağıdır: ücret yalnızca test ETH'siyle ödenir, gerçek para harcanmaz.</p>
<button>Sözleşmeyi kur</button><p role="status"></p>
<script>
const bytecode=${JSON.stringify(bytecode)};
const button=document.querySelector('button'),out=document.querySelector('[role=status]');
const call=(method,params=[])=>window.ethereum.request({method,params});
button.onclick=async()=>{
  if(!window.ethereum){out.textContent='Bu tarayıcıda MetaMask yok. Sayfayı MetaMask kurulu tarayıcıda aç.';return}
  button.disabled=true;
  try{
    const [from]=await call('eth_requestAccounts');
    if(await call('eth_chainId')!=='${SEPOLIA}')await call('wallet_switchEthereumChain',[{chainId:'${SEPOLIA}'}]);
    if(await call('eth_chainId')!=='${SEPOLIA}')throw new Error('Ağ Sepolia değil, işlem gönderilmedi.');
    out.textContent='MetaMask\\'te onayla.';
    const hash=await call('eth_sendTransaction',[{from,data:bytecode}]);
    out.textContent='Gönderildi, bloğa girmesi bekleniyor.';
    let receipt=null;
    while(!receipt){await new Promise(r=>setTimeout(r,3000));receipt=await call('eth_getTransactionReceipt',[hash])}
    if(receipt.status!=='0x1')throw new Error('İşlem zincirde başarısız oldu.');
    out.textContent='Kuruldu. Sözleşme adresi: '+receipt.contractAddress;
  }catch(err){out.textContent=err.code===4001?'Vazgeçtin, hiçbir şey gönderilmedi.':'Olmadı: '+err.message;button.disabled=false}
};
</script></html>`;

async function main() {
  await hre.run('compile');
  const { bytecode } = await hre.artifacts.readArtifact('DAO');
  http
    .createServer((_req, res) => res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page(bytecode)))
    .listen(PORT, '127.0.0.1', () => console.log(`Open http://localhost:${PORT} in the browser that has MetaMask.`));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
