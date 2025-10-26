<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Habibih Store - Layanan Digital & Bot</title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
    
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">

    <style>
        /* CSS RESET & DASAR */
        :root {
            --bg-color: #121212;
            --surface-color: #1e1e1e;
            --primary-color: #00aeff;
            --text-color: #f0f0f0;
            --text-muted: #aaa;
            --border-color: #333;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: 'Poppins', sans-serif;
            background-color: var(--bg-color);
            color: var(--text-color);
            line-height: 1.6;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
        }

        h1, h2, h3 {
            font-weight: 600;
            line-height: 1.2;
            margin-bottom: 1rem;
        }

        h2 {
            font-size: 2.5rem;
            color: var(--primary-color);
            text-align: center;
            margin-bottom: 3rem;
        }

        h3 {
            font-size: 1.5rem;
            border-bottom: 2px solid var(--primary-color);
            padding-bottom: 0.5rem;
            margin-bottom: 1.5rem;
        }

        /* EFEK ANIMASI FADE-IN */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        section {
            padding: 5rem 0;
            animation: fadeInUp 0.7s ease-out forwards;
        }

        /* HEADER & NAVIGASI */
        .header {
            background: rgba(20, 20, 20, 0.8);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border-bottom: 1px solid var(--border-color);
            padding: 1rem 0;
            position: sticky;
            top: 0;
            width: 100%;
            z-index: 1000;
        }

        .header .container {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--text-color);
            text-decoration: none;
        }

        .logo span {
            color: var(--primary-color);
        }

        .nav-links {
            list-style: none;
            display: flex;
            gap: 1.5rem;
        }

        .nav-links a {
            color: var(--text-color);
            text-decoration: none;
            font-weight: 400;
            transition: color 0.3s ease;
        }

        .nav-links a:hover {
            color: var(--primary-color);
        }

        /* BAGIAN HERO (JUDUL) */
        .hero {
            min-height: 70vh;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            flex-direction: column;
        }

        .hero h1 {
            font-size: 3.5rem;
            margin-bottom: 1rem;
            background: linear-gradient(90deg, var(--text-color), var(--primary-color));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .hero p {
            font-size: 1.2rem;
            color: var(--text-muted);
            margin-bottom: 2rem;
            max-width: 600px;
        }

        .cta-button {
            display: inline-block;
            background: var(--primary-color);
            color: #fff;
            padding: 0.8rem 2rem;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            transition: background 0.3s ease, transform 0.3s ease;
        }

        .cta-button:hover {
            background: #008fcc;
            transform: scale(1.05);
        }

        /* LAYOUT KATEGORI LAYANAN (GRID) */
        .service-category {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 2rem;
        }

        /* KARTU HARGA (PRICING CARD) */
        .pricing-card {
            background: var(--surface-color);
            border-radius: 12px;
            padding: 2rem;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            border: 1px solid var(--border-color);
        }

        .pricing-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 10px 30px rgba(0, 174, 255, 0.2);
            border-color: var(--primary-color);
        }

        .pricing-card ul {
            list-style: none;
            margin-top: 1.5rem;
        }

        .pricing-card li {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.9rem 0;
            border-bottom: 1px dashed var(--border-color);
            font-size: 0.95rem;
        }

        .pricing-card li:last-child {
            border-bottom: none;
        }

        .pricing-card li span {
            font-weight: 600;
            color: var(--primary-color);
            font-size: 1rem;
        }
        
        /* Highlight Promo */
        .promo {
            color: #f5d00a; /* Warna kuning untuk promo */
            font-weight: 700 !important;
        }

        .pricing-card .keuntungan {
            background: rgba(0, 174, 255, 0.05);
            border-left: 3px solid var(--primary-color);
            padding: 1rem;
            margin-top: 1.5rem;
            border-radius: 8px;
        }

        .pricing-card .keuntungan h4 {
            font-weight: 600;
            margin-bottom: 0.5rem;
        }

        .pricing-card .keuntungan p {
            font-size: 0.9rem;
            color: var(--text-muted);
            line-height: 1.5;
        }

        /* BAGIAN KONTAK */
        #contact {
            background-color: var(--surface-color);
            text-align: center;
        }

        .contact-wrapper {
            max-width: 800px;
            margin: 0 auto;
        }

        .contact-buttons {
            display: flex;
            justify-content: center;
            gap: 1.5rem;
            margin-top: 2rem;
            flex-wrap: wrap;
        }

        .contact-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.8rem 1.8rem;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            font-size: 1.1rem;
            transition: all 0.3s ease;
        }

        .btn-whatsapp {
            background: #25D366;
            color: #fff;
        }
        .btn-whatsapp:hover {
            background: #1da851;
            transform: scale(1.05);
        }

        .btn-telegram {
            background: #0088cc;
            color: #fff;
        }
        .btn-telegram:hover {
            background: #006da3;
            transform: scale(1.05);
        }

        /* FOOTER */
        footer {
            text-align: center;
            padding: 2rem 0;
            border-top: 1px solid var(--border-color);
            color: var(--text-muted);
            font-size: 0.9rem;
        }
        
        /* RESPONSIF UNTUK MOBILE */
        @media (max-width: 768px) {
            .header .container {
                flex-direction: column;
                gap: 1rem;
            }
            .nav-links {
                flex-wrap: wrap;
                justify-content: center;
                gap: 0.5rem 1rem;
            }
            .hero h1 {
                font-size: 2.5rem;
            }
            .hero p {
                font-size: 1rem;
            }
            h2 {
                font-size: 2rem;
            }
        }

    </style>
</head>
<body>

    <header class="header">
        <div class="container">
            <a href="#" class="logo">Habibih <span>Store</span></a>
            <nav>
                <ul class="nav-links">
                    <li><a href="#bot-services">Bot WA</a></li>
                    <li><a href="#hosting">Hosting</a></li>
                    <li><a href="#social-media">Sosmed</a></li>
                    <li><a href="#others">Lainnya</a></li>
                    <li><a href="#contact">Kontak</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <main>
        <section class="hero" id="home">
            <div class="container">
                <h1>Selamat Datang di Habibih Store</h1>
                <p>Pusat Layanan Marketplace Digital, Bot WhatsApp, Hosting, dan Kebutuhan Sosial Media Anda. Cepat, Aman, dan Terpercaya.</p>
                <a href="#contact" class="cta-button">Pesan Sekarang</a>
            </div>
        </section>

        <section id="bot-services">
            <div class="container">
                <h2>Layanan Bot WhatsApp</h2>
                <div class="service-category">
                    
                    <div class="pricing-card">
                        <h3>🛍️ JPM [ Jasa Push Member ] BASIC</h3>
                        <ul>
                            <li>10 MEMBER <span>RP 2.000</span></li>
                            <li>15 MEMBER <span>RP 5.000</span></li>
                            <li>25 MEMBER <span>RP 8.000</span></li>
                            <li>50 MEMBER <span>RP 12.000</span></li>
                            <li>75 MEMBER <span>RP 15.000</span></li>
                            <li>100 MEMBER <span>RP 25.000</span></li>
                        </ul>
                    </div>

                    <div class="pricing-card">
                        <h3>🛍️ JPM [ Jasa Push Member ] VIP</h3>
                        <ul>
                            <li>50 MEMBER <span>RP 15.000</span></li>
                            <li>100 MEMBER <span>RP 30.000</span></li>
                            <li>150 MEMBER <span>RP 45.000</span></li>
                            <li>200 MEMBER <span>RP 50.000</span></li>
                            <li>250 MEMBER <span>RP 65.000</span></li>
                            <li>300 MEMBER <span>RP 75.000</span></li>
                            <li>350 MEMBER <span>RP 85.000</span></li>
                            <li>400 MEMBER <span>RP 95.000</span></li>
                            <li>450 MEMBER <span>RP 105.000</span></li>
                            <li>500 MEMBER <span>RP 115.000</span></li>
                            <li>FULL 1024 MEMBER <span class="promo">RP 150.000 ⚡</span></li>
                        </ul>
                    </div>

                    <div class="pricing-card">
                        <h3>🛍️ SEWA BOT JAGA GRUP</h3>
                        <ul>
                            <li>Sewa 1 Hari <span>RP 2.000</span></li>
                            <li>Sewa 3 Hari <span>RP 5.000</span></li>
                            <li>Sewa 7 Hari <span>RP 10.000</span></li>
                            <li>Sewa 15 Hari <span>RP 15.000</span></li>
                            <li>Sewa 1 BULAN <span>RP 20.000</span></li>
                            <li>Sewa PERMANEN <span class="promo">RP 25.000 ⚡</span></li>
                        </ul>
                    </div>
                    
                    <div class="pricing-card">
                        <h3>🛍️ SEWA BOT PUSHKONTAK</h3>
                        <ul>
                            <li>Sewa 1 Hari <span>RP 2.000</span></li>
                            <li>Sewa 3 Hari <span>RP 5.000</span></li>
                            <li>Sewa 7 Hari <span>RP 10.000</span></li>
                            <li>Sewa 15 Hari <span>RP 15.000</span></li>
                            <li>Sewa 1 BULAN <span class="promo">RP 20.000 ⚡</span></li>
                        </ul>
                    </div>
                    
                    <div class="pricing-card">
                        <h3>🛍️ SEWA BOT JPM</h3>
                        <ul>
                            <li>Sewa 1 Hari <span>RP 2.000</span></li>
                            <li>Sewa 3 Hari <span>RP 5.000</span></li>
                            <li>Sewa 7 Hari <span>RP 10.000</span></li>
                            <li>Sewa 15 Hari <span>RP 15.000</span></li>
                            <li>Sewa 1 BULAN <span class="promo">RP 20.000 ⚡</span></li>
                        </ul>
                    </div>
                    
                    <div class="pricing-card">
                        <h3>👨‍🔧 JADI BOT WHATSAPP</h3>
                        <ul>
                            <li>⚡ 1 Hari <span>Rp 2.000</span></li>
                            <li>⚡ 3 Hari <span>Rp 5.000</span></li>
                            <li>⚡ 7 Hari <span>RP 10.000</span></li>
                            <li>⚡ 15 Hari <span>Rp 15.000</span></li>
                            <li>✨ 1 Bulan <span>RP 25.000</span></li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>

        <section id="hosting" style="background: var(--surface-color);">
            <div class="container">
                <h2>Layanan Hosting Habibih</h2>
                <div class="service-category">

                    <div class="pricing-card">
                        <h3>⚡ PANEL PTERODACTYL</h3>
                        <ul>
                            <li>Panel Ram 1Gb <span>Rp 1.000</span></li>
                            <li>Panel Ram 2Gb <span>Rp 2.000</span></li>
                            <li>Panel Ram 3Gb <span>Rp 3.000</span></li>
                            <li>Panel Ram 4Gb <span>Rp 4.000</span></li>
                            <li>Panel Ram 5Gb <span>Rp 5.000</span></li>
                            <li>Panel Ram Unlimited <span class="promo">Rp 8.000 ⚡</span></li>
                        </ul>
                        <div class="keuntungan">
                            <h4>📢 Keuntungan:</h4>
                            <p>✅ Anti Delay & Anti Rusuh.<br>
                               ✅ Bot Wa Aktif 24 Jam.<br>
                               ✅ Aman & Anti Delete Server.<br>
                               ✅ Garansi 25 Hari.<br>
                               ✅ Diajarin Cara Pasang Bot WA.</p>
                        </div>
                    </div>

                    <div class="pricing-card">
                        <h3>✨ BISNIS PANEL PTERODACTYL</h3>
                        <ul>
                            <li>Reseller Panel <span>Rp 10.000</span></li>
                            <li>Admin Panel (Adp) <span>Rp 15.000</span></li>
                            <li>Patner Panel (Pt) <span>Rp 20.000</span></li>
                            <li>Tangan Kanan Panel <span>Rp 25.000</span></li>
                            <li>Pengurus Vip Panel <span class="promo">Rp 35.000 ⚡</span></li>
                        </ul>
                        <div class="keuntungan">
                            <h4>📢 Keuntungan:</h4>
                            <p>• Bisa Jual Panel Bot Wa Sepuasnya.<br>
                               • Bisa Jual Harga Panel Lebih Murah.<br>
                               • Untung Banyak Kalau Niat Jualan.<br>
                               • Cocok Buat Kerja Samping.<br>
                               • Auto Balik Modal. 💸</p>
                        </div>
                    </div>

                    <div class="pricing-card">
                        <h3>💻 VPS (Digital Ocean)</h3>
                        <ul>
                            <li>VPS Ram 1 Core 1 <span>Rp 15.000</span></li>
                            <li>VPS Ram 2 Core 2 <span>Rp 20.000</span></li>
                            <li>VPS Ram 4 Core 2 <span>Rp 30.000</span></li>
                            <li>VPS Ram 8 Core 4 <span>Rp 45.000</span></li>
                            <li>VPS Ram 16 Core 4 <span>RP 70.000</span></li>
                            <li>VPS Ram 32 Core 8 <span>RP 125.000</span></li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>

        <section id="social-media">
            <div class="container">
                <h2>Jasa Suntik Media Sosial</h2>
                <div class="service-category">

                    <div class="pricing-card">
                        <h3>SUNTIK LIKE TIKTOK</h3>
                        <ul>
                            <li>1.000 Like <span>Rp 2.000</span></li>
                            <li>2.000 Like <span>Rp 3.000</span></li>
                            <li>3.000 Like <span>Rp 4.000</span></li>
                            <li>4.000 Like <span>Rp 5.000</span></li>
                            <li>5.000 Like <span>Rp 6.000</span></li>
                            <li>6.000 Like <span>Rp 7.000</span></li>
                            <li>7.000 Like <span>Rp 8.000</span></li>
                            <li>8.000 Like <span>Rp 9.000</span></li>
                            <li>9.000 Like <span>Rp 10.000</span></li>
                            <li>10.000 Like <span class="promo">Rp 12.000 ⚡</span></li>
                        </ul>
                    </div>

                    <div class="pricing-card">
                        <h3>SUNTIK VIEWS TIKTOK</h3>
                        <ul>
                            <li>10.000 Views <span>Rp 5.000</span></li>
                            <li>20.000 Views <span>Rp 8.000</span></li>
                            <li>30.000 Views <span>Rp 10.000</span></li>
                            <li>40.000 Views <span>Rp 12.000</span></li>
                            <li>50.000 Views <span>Rp 15.000</span></li>
                            <li>60.000 Views <span>Rp 18.000</span></li>
                            <li>70.000 Views <span>Rp 20.000</span></li>
                            <li>80.000 Views <span>Rp 23.000</span></li>
                            <li>90.000 Views <span>Rp 25.000</span></li>
                            <li>100.000 Views <span class="promo">Rp 30.000 ⚡</span></li>
                        </ul>
                    </div>

                    <div class="pricing-card"