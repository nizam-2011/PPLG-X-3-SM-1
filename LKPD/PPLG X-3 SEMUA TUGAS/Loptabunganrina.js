// Mulai dari nol bray
let saldo = 0; 

// ==========================================
// BAGIAN A: Nyari Saldo 12 Bulan (For Loop)
// ==========================================
for (let bulan = 1; bulan <= 12; bulan++) {
    // 1. Nabung Rp 50.000, kalau bulan genap ditambah Rp 10.000
    saldo += 50000;
    if (bulan % 2 === 0) {
        saldo += 10000;
    }
    
    // 2. Tiap bulan kelipatan 3, dapat bunga 2% dari saldo saat itu
    if (bulan % 3 === 0) {
        saldo += saldo * 0.02;
    }
}
console.log("Saldo setelah 12 bulan: Rp " + Math.round(saldo));


// ==========================================
// BAGIAN B: Kejar Target Rp 2 Juta (While Loop)
// ==========================================
let bulanTambahan = 0;

// Selama saldo belum nyampe 2 juta, tambambahin terus 50 ribu bray
while (saldo < 2000000) {
    saldo += 50000;
    bulanTambahan++;
}
console.log("Butuh tambahan: " + bulanTambahan + " bulan lagi bray.");


// ==========================================
// BAGIAN C: Diambil Kelipatan 250 Ribu (Do-While Loop)
// ==========================================
let jumlahTarik = 0;

// Ambil duitnya dulu, baru cek sisanya di akhir
do {
    saldo -= 250000;
    jumlahTarik++;
} while (saldo >= 250000);

console.log("Bisa narik sebanyak: " + jumlahTarik + " kali");
console.log("Sisa dompet terakhir: Rp " + Math.round(saldo));
