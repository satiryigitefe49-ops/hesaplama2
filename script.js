// HTML içindeki "ekran" isimli kutuyu JavaScript'e tanıtıyoruz
const ekran = document.getElementById('ekran');

// 1. Butonlara basıldığında ekrana yazdıran fonksiyon
function tiklandi(deger) {
    ekran.value = ekran.value + deger; // Eski yazının yanına yeni basılanı ekle
}

// 2. C butonuna basıldığında ekranı temizleyen fonksiyon
function temizle() {
    ekran.value = ""; // Ekranın içini tamamen boş yap
}

// 3. Silme (⌫) butonuna basıldığında son karakteri silen fonksiyon
function sil() {
    ekran.value = ekran.value.slice(0, -1); // Yazının sonundan 1 harf kes
}

// 4. Eşittir (=) butonuna basıldığında hesabı yapan fonksiyon
function hesapla() {
    try {
        // eval() fonksiyonu, ekrandaki yazıyı (örneğin "5+3*2") otomatik hesaplar
        ekran.value = eval(ekran.value);
    } catch (hata) {
        ekran.value = "Hata!"; // Eğer yanlış bir şey yazıldıysa ekranda Hata göster
    }
}