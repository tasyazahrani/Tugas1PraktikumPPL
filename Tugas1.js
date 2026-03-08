// Manajemen Data Mahasiswa (Minimal 10 Data)
const mahasiswa = [
    { nim: "2308107010001", nama: "Adinda Muarriva", nilai: [80, 90, 85] },
    { nim: "2308107010002", nama: "Shafa Disya Aulia", nilai: [70, 75, 80] },
    { nim: "2308107010004", nama: "Dea Zasqia Pasaribu Malau", nilai: [95, 92, 98] },
    { nim: "2308107010006", nama: "Tasya Zahrani", nilai: [80, 95, 90] },
    { nim: "2308107010007", nama: "Maulizar", nilai: [85, 88, 90] },
    { nim: "2308107010008", nama: "Anisa Ramadhani", nilai: [75, 70, 72] },
    { nim: "2308107010009", nama: "Akrimah Usri", nilai: [90, 95, 93] },
    { nim: "2308107010010", nama: "Bunga Rasikhah Haya", nilai: [50, 60, 55] },
    { nim: "2308107010011", nama: "Dian Nazira", nilai: [88, 82, 85] },
    { nim: "2308107010074", nama: "Khairun Nisa", nilai: [78, 80, 82] },
];

// Menggunakan map() untuk menambahkan field IP
const mahasiswaDenganIP = mahasiswa.map(({ nim, nama, nilai }) => {
    const total = nilai.reduce((acc, curr) => acc + curr, 0);
    const rataRata = total / nilai.length;
    const ip = parseFloat((rataRata / 25).toFixed(2)); 
    return { nim, nama, nilai, ip };
});

// Filter mahasiswa yang LULUS (IP >= 3.0)
const lulus = mahasiswaDenganIP.filter(({ ip }) => ip >= 3.0);

// Filter mahasiswa yang TIDAK LULUS (IP < 3.0)
const tidakLulus = mahasiswaDenganIP.filter(({ ip }) => ip < 3.0);

// Menggunakan reduce() untuk rata-rata IPK kelas
const totalIPK = mahasiswaDenganIP.reduce((acc, { ip }) => acc + ip, 0);
const rataRataIPK = totalIPK / mahasiswaDenganIP.length;

// Spread & Rest Operator
const mergeProfiles = (...profiles) => {
    return profiles.reduce((hasil, profile) => {
        return { ...hasil, ...profile };
    }, {});
};

const profile1 = { nama: "Tasya Zahrani" };
const profile2 = { umur: 21 };
const profile3 = { jurusan: "S-1 Informatika" };

const merged = mergeProfiles(profile1, profile2, profile3);

// OUTPUT
console.log("--- Daftar Mahasiswa Lulus (IP >= 3.0) ---");
console.table(lulus);

console.log("\n--- Daftar Mahasiswa Tidak Lulus (IP < 3.0) ---");
console.table(tidakLulus);

console.log(`\nRata-rata IPK Kelas: ${rataRataIPK.toFixed(2)}`);

console.log("\nMerge Profiles Result:");
console.log(merged);