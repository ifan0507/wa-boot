const venom = require("venom-bot");
const express = require("express");

const app = express();
app.use(express.json()); // Untuk mem-parsing JSON dari body request

let waClient;

// Inisialisasi WhatsApp bot
venom
  .create({
    session: "pendaftaran-santri",
    multidevice: true,
    folderNameToken: "tokens",
  })
  .then((client) => {
    console.log("WhatsApp Bot berhasil dijalankan!");
    waClient = client; // Simpan client WhatsApp di variabel global
  })
  .catch((err) => {
    console.error("Error:", err);
  });

// Endpoint untuk mengirim pesan
app.post("/send-message", (req, res) => {
  const { nomor, pesan } = req.body;

  if (!nomor || !pesan) {
    return res.status(400).json({ error: "Nomor dan pesan harus diisi." });
  }

  waClient
    .sendText(`${nomor}@c.us`, pesan)
    .then((result) => {
      console.log("Pesan terkirim:", result);
      res.json({ success: true, result });
    })
    .catch((err) => {
      console.error("Error:", err);
      res.status(500).json({ success: false, error: err.message });
    });
});

// server HTTP
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
