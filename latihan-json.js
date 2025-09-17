// // contoh json
// const contohJson = `{
//     "nama" : "Ucup",
//     "Kelas" : 5 ,
//     "Absen": true,
//     "Tempat_Tinggal" : [
//         "ancol", "Jakarta"
//     ],
//     "Kesukaan" : {
//         "makanan" : "Ayam Geprek",
//         "Minuman" : "Extrajoss"
//     },
//     "Binatang_Kusukaan" : null
// }`;

// // contoh stringify
// const santri = { nama: "farid", umur: 40 };
// const stringify = JSON.stringify(santri);

// // pakai try catch buat handle error
// try {
//   const parsejson = JSON.parse(contohJson); // coba parsing JSON
//   console.log("Nama dari JSON:", parsejson.nama);
//   console.log("Makanan favorit:", parsejson.Kesukaan.makanan);
//   console.log("Tempat Tinggal:", parsejson.Tempat_Tinggal[0]);
// } catch (error) {
//   console.error("Parsing JSON gagal bro:", error.message);
// }

// console.log("Stringify object:", stringify);

// Callback Function
function sayHello(nama, callback) {
  console.log("Hai " + nama);
  callback();
}

function setelahSapa() {
  console.log("Selamat Datang");
}

sayHello("Rizqi", setelahSapa);

// Lebih Simplenya
function sayHello(nama, callback) {
  console.log("Hai " + nama);
  callback();
}

sayHello("Baja", function () {
  setTimeout(() => {
    console.log("Sampai Jumpa");
  }, 5000);
});

console.log("Tunggu Dulu");

