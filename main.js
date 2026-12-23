const inputCari = document.getElementById("cari");
const tombolFilter = document.querySelectorAll(".filter-tombol");
const tombolReset = document.getElementById("reset");
const semuaKartu = document.querySelectorAll(".kartu");
const pesanKosong = document.getElementById("kosong");
const status = document.getElementById("status");

let kategoriAktif = "Semua";

function terapkanFilter() {
    const kata = inputCari.value.trim().toLowerCase();
    let jumlah = 0;

    semuaKartu.forEach(function (kartu) {
        const teks = kartu.textContent.toLowerCase();
        const cocokKata = teks.includes(kata);
        const cocokKategori =
            kategoriAktif === "Semua" || kartu.dataset.kategori === kategoriAktif;

        if (cocokKata && cocokKategori) {
            kartu.hidden = false;
            jumlah++;
        } else {
            kartu.hidden = true;
        }
    });

    pesanKosong.hidden = jumlah !== 0;
    status.textContent =
        jumlah === 0
            ? ""
            : "Menampilkan " + jumlah + " dari " + semuaKartu.length + " layanan.";
}

inputCari.addEventListener("input", terapkanFilter);

tombolFilter.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        kategoriAktif = tombol.dataset.kategori;
        tombolFilter.forEach(function (t) {
            const aktif = t === tombol;
            t.classList.toggle("aktif", aktif);
            t.setAttribute("aria-pressed", aktif ? "true" : "false");
        });
        terapkanFilter();
    });
});

tombolReset.addEventListener("click", function () {
    inputCari.value = "";
    kategoriAktif = "Semua";
    tombolFilter.forEach(function (t) {
        const aktif = t.dataset.kategori === "Semua";
        t.classList.toggle("aktif", aktif);
        t.setAttribute("aria-pressed", aktif ? "true" : "false");
    });
    terapkanFilter();
    inputCari.focus();
});
const form = document.getElementById("form");
const berhasil = document.getElementById("berhasil");
const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setGalat(id, pesan) {
    const kolom = document.getElementById(id);
    const wadah = kolom.closest(".isian");
    const teksGalat = document.getElementById("err-" + id);

    teksGalat.textContent = pesan;
    wadah.classList.toggle("salah", pesan !== "");
    kolom.setAttribute("aria-invalid", pesan !== "" ? "true" : "false");
}
function cekNama(nilai) {
    if (nilai === "") return "Nama wajib diisi.";
    if (nilai.length < 3) return "Nama minimal 3 karakter.";
    return "";
}

function cekEmail(nilai) {
    if (nilai === "") return "Email wajib diisi.";
    if (!polaEmail.test(nilai)) return "Format email tidak valid, contoh: nama@email.com.";
    return "";
}

function cekTopik(nilai) {
    return nilai === "" ? "Silakan pilih salah satu topik." : "";
}

function cekPesan(nilai) {
    if (nilai === "") return "Pesan wajib diisi.";
    if (nilai.length < 10) return "Pesan minimal 10 karakter.";
    return "";
}

const aturan = {
    nama: cekNama,
    email: cekEmail,
    topik: cekTopik,
    pesan: cekPesan
};
function periksaKolom(id) {
    const nilai = document.getElementById(id).value.trim();
    const pesan = aturan[id](nilai);
    setGalat(id, pesan);
    return pesan === "";
}

Object.keys(aturan).forEach(function (id) {
    const kolom = document.getElementById(id);
    kolom.addEventListener("blur", function () { periksaKolom(id); });
    kolom.addEventListener("input", function () {
        if (kolom.closest(".isian").classList.contains("salah")) periksaKolom(id);
    });
});

form.addEventListener("submit", function (e) {
    e.preventDefault();
    berhasil.hidden = true;

    let semuaValid = true;
    let kolomPertamaSalah = null;

    Object.keys(aturan).forEach(function (id) {
        if (!periksaKolom(id)) {
            semuaValid = false;
            if (!kolomPertamaSalah) kolomPertamaSalah = document.getElementById(id);
        }
    });

    if (!semuaValid) {
        kolomPertamaSalah.focus();
        return;
    }

    const nama = document.getElementById("nama").value.trim();
    const topik = document.getElementById("topik").value;

    berhasil.textContent =
        "Terima kasih, " + nama + ". Permintaan Anda tentang \"" + topik + "\" berhasil dicatat.";
    berhasil.hidden = false;
    berhasil.focus();

    form.reset();
    Object.keys(aturan).forEach(function (id) { setGalat(id, ""); });
});

terapkanFilter();