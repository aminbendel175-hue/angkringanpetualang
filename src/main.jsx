
import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

function App(){
return (
<div>
<section className="hero">
<h1>ANGKRINGAN PETUALANG</h1>
<p>Menjelajah Rasa, Menemukan Cerita</p>
<a className="btn" href="#menu">Lihat Menu</a>
</section>

<section className="container">
<h2>Tentang Kami</h2>
<p>Tempat ngopi, nongkrong, dan berkarya melalui lukis canvas serta totebag.</p>
</section>

<section id="menu" className="container cards">
<div className="card">
<h3>Makanan</h3>
<p>Nasi Kucing • Sate Usus • Cireng • Roti Bakar</p>
</div>
<div className="card">
<h3>Minuman</h3>
<p>Kopi Susu Gula Aren • Matcha • Chocolate Latte</p>
</div>
</section>

<section className="container">
<h2>Ruang Berkarya</h2>
<p>🎨 Lukis Canvas</p>
<p>👜 Lukis Totebag</p>
</section>

<section className="container gallery">
<h2>Galeri</h2>
<p>Tambahkan foto makanan, suasana, dan karya pelanggan di sini.</p>
</section>

<footer>
<h3>Angkringan Petualang</h3>
<p>Where Coffee Meets Creativity</p>
</footer>
</div>
)}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
