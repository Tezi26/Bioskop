import React from "react";
import "./Ticket.css";

export default function TicketForm() {
  return (
    <body>
    <div className="ticket-form">
      <h2>Pemesanan Tiket</h2>
      <form>
        <label>Nama Lengkap</label>
        <input type="text" placeholder="Masukkan nama kamu" required />

        <label>Judul Film</label>
        <select required>
          <option value="">Pilih Film</option>
          <option value="chainsaw">Chainsaw Man</option>
          <option value="spiderman">Spider-Man: Into the Spider-Verse</option>
          <option value="uma">Uma Musume: Beginning of a New Era</option>
          <option value="onepunch">One Punch Man</option>
        </select>

        <label>Jam Tayang</label>
        <select required>
          <option value="">Pilih Jam</option>
          <option>10:00 - 12:00</option>
          <option>13:00 - 15:00</option>
          <option>17:00 - 19:00</option>
          <option>20:00 - 22:00</option>
        </select>

        <label>Jumlah Tiket</label>
        <input type="number" min="1" max="10" defaultValue="1" required />

        <label>Metode Pembayaran</label>
        <select required>
          <option value="">Pilih Metode</option>
          <option>QRIS</option>
          <option>Transfer Bank</option>
          <option>COD (Bayar di Tempat)</option>
        </select>

        <button type="submit">Pesan Sekarang</button>
      </form>
    </div>
    </body>
  );
}
