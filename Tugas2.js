// Fungsi untuk membuat delay acak 500 - 2000ms
const delay = () => Math.floor(Math.random() * (2000 - 500 + 1) + 500);

// 1. Simulasi Data Fetching dengan Promise
const fetchMahasiswa = (nim) => new Promise(resolve => {
    setTimeout(() => {
        resolve({ nim: nim, nama: `Mahasiswa ${nim}` });
    }, delay());
});

const fetchNilai = (nim) => new Promise(resolve => {
    setTimeout(() => {
        resolve([3.2, 3.5, 3.7]);
    }, delay());
});

const fetchJadwal = (prodi) => new Promise(resolve => {
    setTimeout(() => {
        resolve('Praktikum Proyek Perangkat Lunak (PPL) - Senin');
    }, delay());
});

// 2. Perbandingan Sequential vs Parallel
const runTask = async () => {
    const nimTarget = '2308107010006';
    const prodiTarget = 'S-1 Informatika';

    console.log("--- Memulai Pengambilan Data --- \n");

    // SEQUENTIAL (Satu per satu) 
    const startSeq = Date.now();
    
    const mhs = await fetchMahasiswa(nimTarget);
    const nilai = await fetchNilai(nimTarget);
    const jadwal = await fetchJadwal(prodiTarget);
    
    const sequentialResult = {
        ...mhs,
        nilai: nilai,
        prodi: prodiTarget,
        jadwal: jadwal
    };
    
    const endSeq = Date.now();
    console.log("Sequential Result:");
    console.log(sequentialResult);
    // Menampilkan dalam ms (tanpa dibagi 1000)
    console.log(`Sequential: ${endSeq - startSeq}ms\n`);

    // PARALLEL (Bersamaan menggunakan Promise.all) 
    const startPar = Date.now();
    
    const [dataMhs, dataNilai, dataJadwal] = await Promise.all([
        fetchMahasiswa(nimTarget),
        fetchNilai(nimTarget),
        fetchJadwal(prodiTarget)
    ]);
    
    const parallelResult = {
        ...dataMhs,
        nilai: dataNilai,
        prodi: prodiTarget,
        jadwal: dataJadwal
    };
    
    const endPar = Date.now();
    console.log("Parallel Result:");
    console.log(parallelResult);

    // Menampilkan dalam ms
    console.log(`Parallel: ${endPar - startPar}ms`);
};

runTask();