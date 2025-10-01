// SEED variasi awal (kalau mau dipakai untuk randomisasi)
const SEED = 123;

// array penampung log
let logs = [];

// ---------- Bagian mistery (Hoisting & Scope) ----------

// var di-hoist, bisa diakses sebelum didefinisikan (undefined dulu, lalu isi "A")
var a = "A";

// function declaration juga di-hoist
function logB() {
    // di sini sengaja kita mainin scope
    var b = "B";
    logs.push(b);
}

// let / const: harus dipanggil setelah deklarasi
let c = "C";
const d = "D";

// ---------- Fungsi utama ----------
function runLogger() {
    logs = []; // reset biar fresh

    // panggil sesuai target
    logs.push(a); // "A"
    logB();       // "B"
    logs.push(c); // "C"
    logs.push(d); // "D"

    // IIFE dimasukkan di sini, agar "E" muncul terakhir
    (function() {
        // block scope
        let e = "E";
        logs.push(e);
    })();

    // tampilkan di halaman
    document.getElementById("Output").textContent = logs.join("|");
}
