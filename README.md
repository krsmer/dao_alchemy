# DAO Uygulaması

Merkeziyetsiz Özerk Organizasyon (DAO) uygulaması - Kullanıcılar cüzdan bağlayabilir, anket oluşturabilir ve oy kullanabilir.

## 🎯 Özellikler

- ✅ MetaMask cüzdan bağlantısı
- ✅ Anket/Teklif oluşturma
- ✅ Tekliflere oy verme
- ✅ Blockchain üzerinde şeffaf kayıt
- ✅ 7 günlük oylama süresi

## 🛠️ Teknoloji Stack

- **Frontend**: Next.js 14 + TypeScript + React 18
- **Smart Contracts**: Solidity 0.8.20
- **Development Framework**: Hardhat
- **Web3 Library**: ethers.js v6
- **Blockchain**: Ethereum (Sepolia Testnet)

## 📁 Proje Yapısı

```
alchemy_finalproject/
├── contracts/          # Solidity smart contract'lar
│   └── DAO.sol        # Ana DAO contract'ı
├── scripts/           # Deployment scriptleri
│   └── deploy.js      # Contract deployment
├── test/              # Smart contract testleri
│   └── DAO.test.js    # DAO testleri
├── frontend/          # Next.js uygulaması
│   ├── src/
│   │   ├── app/       # Next.js App Router
│   │   └── components/# React componentleri
│   └── public/        # Statik dosyalar
├── hardhat.config.js  # Hardhat konfigürasyonu
└── package.json       # Proje bağımlılıkları
```

## 🚀 Kurulum

### 1. Bağımlılıkları Yükleyin

Ana dizinde:

```bash
npm install
```

Frontend için:

```bash
cd frontend
npm install
cd ..
```

### 2. Ortam Değişkenlerini Ayarlayın

`.env.example` dosyasını `.env` olarak kopyalayın:

```bash
cp .env.example .env
```

`.env` dosyasını düzenleyin:

```env
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR-API-KEY
PRIVATE_KEY=your-private-key-here
```

> ⚠️ **Uyarı**: `.env` dosyasını asla git'e commit etmeyin!

### 3. Smart Contract'ı Derleyin

```bash
npm run compile
```

### 4. Testleri Çalıştırın

```bash
npm test
```

### 5. Smart Contract'ı Deploy Edin

Yerel Hardhat ağına deploy:

```bash
npx hardhat node  # Bir terminal penceresinde
npm run deploy    # Başka bir terminal penceresinde
```

Sepolia testnet'e deploy:

```bash
npm run deploy -- --network sepolia
```

Deploy edilen contract adresini not alın!

### 6. Frontend Konfigürasyonu

`frontend/.env.local.example` dosyasını `frontend/.env.local` olarak kopyalayın:

```bash
cd frontend
cp .env.local.example .env.local
```

Deploy edilmiş contract adresini ekleyin:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
```

### 7. Frontend'i Başlatın

```bash
cd frontend
npm run dev
```

Uygulama http://localhost:3000 adresinde çalışacaktır.

## 🎮 Kullanım

1. **MetaMask Kurulumu**

   - MetaMask tarayıcı eklentisini yükleyin
   - Sepolia testnet'e bağlanın
   - Test ETH alın: https://sepoliafaucet.com

2. **Cüzdan Bağlama**

   - Uygulamayı açın
   - "Cüzdan Bağla" butonuna tıklayın
   - MetaMask'ta onaylayın

3. **Teklif Oluşturma**

   - "Yeni Teklif Oluştur" bölümüne gidin
   - Açıklama yazın
   - İşlemi onaylayın

4. **Oy Kullanma**
   - Aktif teklifleri görüntüleyin
   - Oy vermek istediğiniz teklife tıklayın
   - İşlemi onaylayın

## 📝 Smart Contract Fonksiyonları

### `createProposal(string description)`

Yeni bir teklif oluşturur.

- **Parametreler**: Teklif açıklaması
- **Döndürür**: Teklif ID'si

### `vote(uint256 proposalId)`

Bir teklife oy verir.

- **Parametreler**: Teklif ID'si
- **Kısıtlamalar**: Her adres sadece bir kez oy verebilir

### `getProposal(uint256 proposalId)`

Teklif detaylarını getirir.

- **Döndürür**: ID, açıklama, oy sayısı, deadline, durum, oluşturan

### `hasVoted(uint256 proposalId, address voter)`

Bir adresin oy verip vermediğini kontrol eder.

## 🧪 Test

Tüm testleri çalıştırın:

```bash
npm test
```

Belirli bir test dosyasını çalıştırın:

```bash
npx hardhat test test/DAO.test.js
```

Test kapsamını görüntüleyin:

```bash
npx hardhat coverage
```

## 🔒 Güvenlik

- Private key'lerinizi asla paylaşmayın
- `.env` dosyasını git'e eklemeyin
- Ana ağa deploy etmeden önce kapsamlı testler yapın
- Smart contract'ı profesyonel bir audit'ten geçirin

## 🛣️ Roadmap

- [ ] Token bazlı oylama sistemi
- [ ] Teklif yürütme mekanizması
- [ ] Çok seçenekli oylamalar
- [ ] Delegasyon sistemi
- [ ] Zaman kilitli tokenlar
- [ ] IPFS ile teklif detayları
- [ ] Mobil responsive tasarım iyileştirmeleri

## 📄 Lisans

MIT License

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📞 İletişim

Sorularınız için issue açabilirsiniz.

## 🙏 Teşekkürler

- Alchemy University
- Hardhat Ekibi
- OpenZeppelin
- Ethereum Topluluğu
