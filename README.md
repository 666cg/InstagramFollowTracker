<div align="center">

# 🟣 Takip Defteri

**Kim geri takip etmiyor? · Who doesn’t follow you back?**

![JavaScript](https://img.shields.io/badge/JavaScript-18181B?logo=javascript&logoColor=F7DF1E)
![Browser Console](https://img.shields.io/badge/Browser_Console-805AD5)
![Read Only](https://img.shields.io/badge/Read_Only-13795B)

[🇹🇷 Türkçe](#turkce) · [🇬🇧 English](#english) · [📄 InstagramFollowTracker.js](./InstagramFollowTracker.js)

<img src="./preview-results.png" width="780" alt="Takip Defteri sonuç ekranı / Results dashboard">

<sub>Örnek hesaplarla hazırlanmış önizleme · Preview with sample accounts</sub>

</div>

<a id="turkce"></a>

## 🇹🇷 Türkçe

Takip Defteri, Instagram’da takip ettiğin hesapları takipçilerinle karşılaştıran bir JavaScript aracıdır. Kendi profilinde tarayıcı konsolundan çalışır. Kurulum, arşiv indirme veya listeleri elle kaydırma gerektirmez. Arayüz Türkçedir.

### ✨ Neler yapabilirsin?

- **🔎 Üç listeyi incele.** Seni geri takip etmeyenleri, karşılıklı takipte olduğun hesapları ve senin geri takip etmediğin kişileri gör.
- **🧩 Tekrarlanan kayıtları ayıkla.** Araç, hesapları Instagram kimliklerine göre eşleştirir ve aynı hesabı bir kez sayar.
- **📊 Taramayı izle.** İlerlemeyi takip et, gerektiğinde durdur ve eksik kayıt uyarılarını gör.
- **📥 Sonuçları kaydet.** Kullanıcı adına göre ara, profilleri yeni sekmede aç veya seçili listenin filtrelenmiş sonuçlarını CSV olarak indir.

### 🚀 Nasıl kullanılır?

1. Masaüstü tarayıcında [Instagram](https://www.instagram.com/) hesabına giriş yap ve kendi profilini aç. **Profili düzenle** düğmesi görünür olmalı.
2. [InstagramFollowTracker.js](./InstagramFollowTracker.js) dosyasını aç. Kodu incele ve yalnızca ne yaptığını anlıyorsan tamamını kopyala.
3. Instagram sekmesinde geliştirici araçlarını aç. Windows veya Linux’ta **F12**, macOS’ta **⌥ + ⌘ + I** tuşlarını kullanabilirsin.
4. **Console** sekmesine kodu yapıştır ve **Enter** tuşuna bas.
5. **Taramayı başlat** düğmesine tıkla. Tarama boyunca profil sayfasında kal.

### 🟠 Kısmi sonuç ne demek?

Örneğin araç 207 takipçinin tamamını, ancak takip ettiğin 273 hesabın yalnızca 271’ini okursa karşılaştırmayı bu 271 hesapla sınırlar. Kalan iki hesabın durumunu bilemez. Yanlış sınıflandırmayı önlemek için **Senin takip etmediklerin** listesini gizler.

Takipçi listesi eksikse veya başlangıç ve bitiş sayıları farklıysa sonuç göstermez. Sayıların eşleşmesi tek başına tüm kayıtların güncel olduğunu garanti etmez.

### 🔐 Gizlilik ve sınırlar

Araç, açık Instagram oturumunu kullanarak Instagram’a okuma istekleri gönderir. Parolanı istemez, otomatik takip veya takipten çıkma işlemi yapmaz. Karşılaştırma tarayıcıda gerçekleşir. İndirdiğin CSV dosyası cihazında kalır.

Bu bağımsız proje Instagram veya Meta ile bağlantılı değildir. Instagram’ın dahili arayüzleri değişebilir. Otomatik istekler [Instagram Kullanım Koşulları](https://help.instagram.com/581066165581870) kapsamında kısıtlanabilir. **HTTP 429** alırsan taramayı durdur ve art arda yeniden deneme.

---

<a id="english"></a>

## 🇬🇧 English

Takip Defteri compares the accounts you follow on Instagram with your followers. It runs in your browser console on your own profile. No installation, data export, or manual scrolling is required. **The interface is in Turkish.**

### ✨ Features

- **🔎 Explore three lists.** See who doesn’t follow you back, who follows you mutually, and which followers you don’t follow back.
- **🧩 Avoid duplicate counts.** The script matches accounts by Instagram ID and counts each account once.
- **📊 Watch the scan.** Track progress, stop at any time, and see when records are missing.
- **📥 Save your results.** Search by username, open profiles in new tabs, or export the filtered results from the selected list as a CSV.

### 🚀 Quick start

1. Sign in to [Instagram](https://www.instagram.com/) in a desktop browser and open your own profile. Make sure **Edit profile** is visible.
2. Open [InstagramFollowTracker.js](./InstagramFollowTracker.js). Review the script and copy it only if you understand what it does.
3. Open Developer Tools in the Instagram tab. Use **F12** on Windows or Linux, or **⌥ + ⌘ + I** on macOS.
4. Paste the script into the **Console** and press **Enter**.
5. Click **Taramayı başlat** (Start scan). Stay on your profile until the scan finishes.

| Turkish control | English meaning |
| --- | --- |
| Geri takip etmeyen | Accounts that don’t follow you back |
| Karşılıklı | Mutual follows |
| Senin takip etmediklerin | Followers you don’t follow back |
| Durdur | Stop scan |
| CSV indir | Download CSV |

### 🟠 Understanding partial results

Suppose the script reads all 207 followers but only 271 of the 273 accounts you follow. It compares those 271 accounts and leaves the other two unclassified. It hides **Followers you don’t follow back** because the missing records could cause false matches.

If the follower list is incomplete or the profile counts change during a scan, the script withholds results. Matching counts alone cannot guarantee that every record is up to date.

### 🔐 Privacy and limitations

The script uses your active Instagram session to send read-only requests to Instagram. It never asks for your password or follows or unfollows anyone. The comparison runs in your browser. Any CSV you download stays on your device.

This independent project is unaffiliated with Instagram or Meta. Instagram’s internal interfaces may change. Automated requests may be restricted under [Instagram’s Terms of Use](https://help.instagram.com/581066165581870). If you receive **HTTP 429**, stop scanning and avoid repeated retries.

---

<div align="center">

<img src="./preview-start.png" width="64%" alt="Başlangıç ekranı / Start screen">
<img src="./preview-mobile.png" width="29%" alt="Dar ekran görünümü / Narrow layout">

</div>
