function simpanData(event) {
    event.preventDefault();

    let nik = document.forms[0]["nik"].value;
    let nama = document.forms[0]["nama"].value;
    let jk = document.querySelector('input[name="jk"]:checked');
    let alamat = document.forms[0]["alamat"].value;
    let tgl_lahir = document.forms[0]["tgl_lahir"].value;
    let agama = document.forms[0]["agama"].value;

    if (nik === "" || nama === "" || !jk || alamat === "" || tgl_lahir === "" || agama === "") {
        alert("Semua data harus diisi!");
        return;
    }

    let hasil =
        "=== DATA PENDAFTARAN ===\n\n" +
        "NIK: " + nik + "\n" +
        "Nama: " + nama + "\n" +
        "Jenis Kelamin: " + jk.value + "\n" +
        "Alamat: " + alamat + "\n" +
        "Tanggal Lahir: " + tgl_lahir + "\n" +
        "Agama: " + agama;

    alert(hasil);
}

document.querySelector("form").addEventListener("submit", simpanData);