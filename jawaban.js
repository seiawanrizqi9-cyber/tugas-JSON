// Soal 1
const dataSiswa = {
  nama: "Andi Mahardika",
  umur: 19,
  jurusan: "Bisnis Digital",
};

const siswaJSON = JSON.stringify(dataSiswa);

console.log(dataSiswa);
console.log(siswaJSON);

// Soal 2
const elektronik = {
  produk: "Laptop",
  harga: 7500000,
  stok: 10,
};

const elektronikJSON = JSON.stringify(elektronik);

console.log(elektronik);
console.log(elektronikJSON);

// Soal 3
const belanja = {
  produk: ["Tepung", "Minyak"],
  jumlah: [4, 5],
  harga: [18000, 23000],
};

const belanjaJSON = JSON.stringify(belanja);

console.log(belanja);
console.log(belanjaJSON);

// Soal 4
const Mahasiswa = `{"nama":"Budi","usia":21,"status":"Mahasiswa"}`;

const murid = JSON.parse(Mahasiswa);

console.log(murid);
console.log(murid.nama);
console.log(murid.status);

// Soal 5
const buah = `["apel", "jeruk", "pisang"]`;

const makan = JSON.parse(buah);

makan.forEach(function (nama, index) {
  console.log(`buah ke-${index + 1}: ${nama}`);
});

// Soal 6
const mobil = { merk: "Honda", model: "Civic", tahun: 2022 };

const mobilJSON = JSON.stringify(mobil);
const pameran = JSON.parse(mobilJSON);

for (let key in pameran) {
  console.log(key, ":", pameran[key]);
}

// Soal 7
function sapaUsers(nama, callback) {
  console.log("Hai " + nama);
  callback();
}

function setelahSapa() {
    console.log("Selamat belajar JSON!")
}

sapaUsers("Rizqi", setelahSapa)

// Soal 8
function hitungLuas(panjang, lebar, callback) {
    let hasil = panjang * lebar
    console.log("Luas:", hasil)
    callback(hasil)
}

function setelahHItung(nilai) {
    console.log("Hasil:",nilai)
}

hitungLuas(12, 9, setelahHItung)

// Soal 9 
function prosesData(data, callback) {
    const dataMurid = ["Andi", "Bambang", "Ilya"]
    let isi = dataMurid.length
    console.log("Jumlah murid:", isi)
    callback(isi)
}

function cekData(cek) {
    console.log(cek)
}

prosesData("null", cekData)

// Soal 10
function sapaUser(nama, callback) {
  console.log("Hai " + nama);
  callback();
}

sapaUsers("Aisyah", function () {
    console.log("Sampai Jumpa!");
  });

// Soal 11
function kirimPesan(pesan, callback) {
  console.log("Awal Pesan:", pesan);
  callback(pesan);
}

kirimPesan("Belajar json itu seru banget", function (teks) {
    console.log("Hasil:", teks.toUpperCase());
  });

// Soal 12
function prosesAsync(callback) {
  console.log("Mulai proses");
  callback();
}

prosesAsync(function () {
  setTimeout(() => {
    console.log("Proses selesai setelah 2 detik");
  }, 2000);
});

console.log("Tunggu Dulu");

// Soal 13
function ambilData(callback) {
  console.log("Mulai penambilan data");
  callback();
}

ambilData(function () {
  setTimeout(() => {
    const alat = { id: 1, nama: "Laptop"}
    console.log(alat)
  }, 3000);
});

console.log("Tunggu Dulu sebentar");