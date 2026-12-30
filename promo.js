(function () {
  var nodes = document.querySelectorAll("[data-promo]");
  if (!nodes.length) return;
  var until = Date.parse("2027-01-03T23:59:00+07:00");
  var active = Date.now() <= until;
  var html = active
    ? "Promo sampai Minggu, 3 Januari 2027 pukul 23.59 WIB: kode <strong>TAHUNBARU27</strong> diskon 30%. Setelah itu, kode <strong>CELLCOM10</strong> diskon 10%."
    : "Kode <strong>CELLCOM10</strong> memberi diskon 10%. Promo <strong>TAHUNBARU27</strong> (diskon 30%) sudah berakhir pada 3 Januari 2027 pukul 23.59 WIB.";
  nodes.forEach(function (node) {
    node.innerHTML = html;
  });
})();
