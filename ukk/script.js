function hitungAngsuran() {
  const harga = +document.getElementById("harga").value;
  const dpPersen = +document.getElementById("dp").value;
  const tenorTahun = +document.getElementById("tenor").value;

  if (!harga || !dpPersen || !tenorTahun) {
    alert("Harap isi semua input dengan benar!");
    return;
  }
  if (dpPersen < 0 || dpPersen > 100) {
    alert("DP harus antara 0% - 100%");
    return;
  }

  const bunga = harga * 0.2; // bunga 20%
  const dpNominal = (dpPersen / 100) * harga;
  const bulan = tenorTahun * 12;
  const angsuran = ((harga + bunga) - dpNominal) / bulan;

  document.getElementById("hasil").innerHTML = `
    <h3>Hasil Perhitungan</h3>
    <p>Harga Kendaraan: Rp ${harga.toLocaleString()}</p>
    <p>DP (${dpPersen}%): Rp ${dpNominal.toLocaleString()}</p>
    <p>Tenor: ${tenorTahun} tahun (${bulan} bulan)</p>
    <p>Bunga (20%): Rp ${bunga.toLocaleString()}</p>
    <hr>
    <p><strong>Angsuran per Bulan: Rp ${angsuran.toLocaleString()}</strong></p>
  `;
}

function resetHasil() {
  document.getElementById("hasil").innerHTML = "";
}
