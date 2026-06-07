const youtubeData = {
    1: { title: "Bab 1: Pengenalan & Jenis Matriks", url: "https://youtu.be/ZxDkHAkvwt8?si=jluLkby-j5D4Dk4F" },
    2: { title: "Bab 2: Menghitung Determinan Matriks", url: "https://youtu.be/0Ipy1aKNZa8?si=RUYd68rxTXORzY0S" },
    3: { title: "Bab 3: Konsep Sifat Invers Matriks", url: "https://youtu.be/CzrlEdZdhB0?si=efo8K5yFxMxk1sfO" },
    4: { title: "Bab 4: Mencari Invers dengan Adjoin", url: "https://youtu.be/xUVboOdUb7k?si=ZEXz5jn0w_CXubws" },
    5: { title: "Bab 5: Langkah Operasi Baris Elementer", url: "https://youtu.be/4UGhGZd3EMM?si=C6KybMs6xQa5XrVV" },
    6: { title: "Bab 6: Hubungan Determinan & Invers", url: "https://youtu.be/vHc9uvVAq5c?si=6_n9D5qaDu7FvqV_" },
    7: { title: "Bab 7: Aplikasi Matriks pada SPL", url: "https://youtu.be/m9LWEp1OI5o?si=G7TL2dHtgtP1SO5O" }
};

const materiData = {
    1: `
        <div class="materi-section">
            <h2 class="materi-title">1. Struktur Aljabar & Klasifikasi Komplit Jenis Matriks</h2>
            <p class="materi-p">Secara formal, matriks persegi diatur menggunakan notasi indeks ganda gundal <b>A = (a<sub>ij</sub>)</b>. Berdasarkan pola susunan entri nilainya, matriks diklasifikasikan menjadi beberapa jenis sakral:</p>
            
            <div class="highlight-box">
                <b>Daftar Jenis Matriks Berdasarkan Karakteristik Entri:</b>
                <ul class="bullet-list" style="margin-top:6px; display:flex; flex-direction:column; gap:6px;">
                    <li><b>Matriks Nol (0):</b> Seluruh entri bernilai nol.</li>
                    <li><b>Matriks Baris:</b> Hanya terdiri dari satu baris tunggal berdimensi 1x<i>n</i>.</li>
                    <li><b>Matriks Kolom:</b> Hanya terdiri dari satu kolom tunggal berdimensi <i>m</i>x1.</li>
                    <li><b>Matriks Persegi:</b> Memiliki jumlah baris dan kolom yang sama besar (<i>m</i> = <i>n</i>).</li>
                    <li><b>Matriks Diagonal:</b> Matriks persegi yang seluruh elemen di luar diagonal utamanya bernilai nol (a<sub>ij</sub> = 0 untuk i ≠ j).</li>
                    <li><b>Matriks Skalar:</b> Matriks diagonal yang semua entri diagonal utamanya bernilai konstan seragam (bukan nol/satu).</li>
                    <li><b>Matriks Identitas (I):</b> Matriks diagonal khusus di mana semua entri diagonal utamanya bernilai tepat 1.</li>
                </ul>
            </div>

            <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap; margin-bottom: 12px;">
                <div class="matrix-block">
                    <span style="margin-right:6px;">Contoh Skalar (k=5):</span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>5</div><div>0</div><div>0</div><div>5</div></div><div class="matrix-bracket-right"></div>
                </div>
                <div class="matrix-block">
                    <span style="margin-right:6px;">Contoh Identitas:</span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>1</div><div>0</div><div>0</div><div>1</div></div><div class="matrix-bracket-right"></div>
                </div>
            </div>

            <div class="example-card">
                <span class="example-tag">Eksperimen Soal</span>
                <p class="example-q">Diberikan operasi kombinasi linear matriks skalar berikut, hitung nilai determinan akhirnya:</p>
                <div class="matrix-block" style="margin-bottom:12px;">
                    <span style="margin-right:6px;">M = 3 · </span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>1</div><div>0</div><div>0</div><div>1</div></div><div class="matrix-bracket-right"></div>
                    <span style="margin-left:6px; margin-right:6px;"> - </span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>0</div><div>2</div><div>1</div><div>0</div></div><div class="matrix-bracket-right"></div>
                </div>
                <div class="sol-box">
                    <div class="sol-step"><b>Langkah 1:</b> Kalikan skalar ke matriks pertama: [[3, 0], [0, 3]].</div>
                    <div class="sol-step"><b>Langkah 2:</b> Lakukan pengurangan elemen: [[3-0, 0-2], [0-1, 3-0]] = [[3, -2], [-1, 3]].</div>
                    <div class="sol-step"><b>Langkah 3:</b> Hitung determinan (ad - bc): (3 · 3) - (-2 · -1) = 9 - 2 = <span class="ans-final">7</span>.</div>
                </div>
            </div>
        </div>
    `,
    2: `
        <div class="materi-section">
            <h2 class="materi-title">2. Pemetaan Skalar & Hukum Sifat Determinan</h2>
            <p class="materi-p">Determinan melambangkan faktor penskalaan volume orientasi ruang. Untuk matriks 2x2, determinan dihitung murni dengan jalinan silang diagonal.</p>
            
            <div class="highlight-box">
                <b>Rumus Determinan Ordo 2x2:</b><br><br>
                <div class="matrix-block">
                    <span style="margin-right:6px;">Jika A =</span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>a</div><div>b</div><div>c</div><div>d</div></div><div class="matrix-bracket-right"></div>
                    <span style="margin-left:10px;">➔ det(A) = |A| = (a · d) - (b · c)</span>
                </div>
            </div>

            <div class="example-card">
                <span class="example-tag">Eksperimen Soal</span>
                <p class="example-q">Tentukan nilai determinan dari susunan matriks riil di bawah ini:</p>
                <div class="matrix-block" style="margin-bottom:12px;">
                    <span style="margin-right:6px;">A =</span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>4</div><div>3</div><div>1</div><div>5</div></div><div class="matrix-bracket-right"></div>
                </div>
                <div class="sol-box">
                    <div class="sol-step"><b>Langkah 1:</b> Petakan komponen utama: a = 4, b = 3, c = 1, d = 5.</div>
                    <div class="sol-step"><b>Langkah 2:</b> Jalankan substitusi rumus kalkulasi (a · d) - (b · c).</div>
                    <div class="sol-step"><b>Kalkulasi:</b> (4 · 5) - (3 · 1) = 20 - 3 = <span class="ans-final">17</span>.</div>
                </div>
            </div>
        </div>
    `,
    3: `
        <div class="materi-section">
            <h2 class="materi-title">3. Batas Eksistensi & Karakteristik Invers</h2>
            <p class="materi-p">Matriks non-singular (det ≠ 0) menjamin basis ruang vektor bebas linear sehingga gerbang invers terbuka lebar.</p>
            
            <div class="highlight-box">
                <b>Syarat Batas Eksistensi:</b><br>
                • Jika det(A) = 0 ➔ Singular (Invers tidak ada / tidak terdefinisi karena pembagian nol)<br>
                • Jika det(A) ≠ 0 ➔ Non-Singular (Invers eksis secara tunggal)
            </div>

            <div class="example-card">
                <span class="example-tag">Eksperimen Soal</span>
                <p class="example-q">Selidiki apakah matriks berikut memiliki invers atau bersifat singular:</p>
                <div class="matrix-block" style="margin-bottom:12px;">
                    <span style="margin-right:6px;">B =</span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>6</div><div>4</div><div>3</div><div>2</div></div><div class="matrix-bracket-right"></div>
                </div>
                <div class="sol-box">
                    <div class="sol-step"><b>Langkah 1:</b> Hitung determinan matriks B terlebih dahulu.</div>
                    <div class="sol-step"><b>Kalkulasi:</b> det(B) = (6 · 2) - (4 · 3) = 12 - 12 = 0.</div>
                    <div class="sol-step"><b>Kesimpulan:</b> Karena det(B) = 0, matriks B tergolong <span class="ans-final">Singular (Tidak Memiliki Invers)</span>.</div>
                </div>
            </div>
        </div>
    `,
    4: `
        <div class="materi-section">
            <h2 class="materi-title">4. Konstruksi Analitis Invers Metode Adjoin</h2>
            <p class="materi-p">Metode Adjoin membalik elemen diagonal utama dan mengubah tanda visual pada diagonal samping secara instan.</p>
            
            <div class="highlight-box">
                <b>Rumus Mutlak Invers Matriks 2x2:</b><br><br>
                <div class="matrix-block">
                    <span style="margin-right:6px;">A<sup>-1</sup> = 1 / (ad - bc) · </span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>d</div><div>-b</div><div>-c</div><div>a</div></div><div class="matrix-bracket-right"></div>
                </div>
            </div>

            <div class="example-card">
                <span class="example-tag">Eksperimen Soal</span>
                <p class="example-q">Konstruksikan matriks invers dari susunan data numerik berikut:</p>
                <div class="matrix-block" style="margin-bottom:12px;">
                    <span style="margin-right:6px;">A =</span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>3</div><div>5</div><div>1</div><div>2</div></div><div class="matrix-bracket-right"></div>
                </div>
                <div class="sol-box">
                    <div class="sol-step"><b>Langkah 1:</b> Hitung det(A) = (3 · 2) - (5 · 1) = 6 - 5 = 1.</div>
                    <div class="sol-step"><b>Langkah 2:</b> Bentuk Adjoin(A) dengan menukar 3 dan 2, lalu beri minus pada 5 and 1 ➔ [[2, -5], [-1, 3]].</div>
                    <div class="sol-step"><b>Langkah 3:</b> Kalikan dengan 1/det(A) ➔ 1/1 · [[2, -5], [-1, 3]].</div>
                    <div class="sol-step"><b>Hasil:</b> <span class="ans-final">[[2, -5], [-1, 3]]</span>.</div>
                </div>
            </div>
        </div>
    `,
    5: `
        <div class="materi-section">
            <h2 class="materi-title">5. Transformasi Matriks Menggunakan Aturan OBE</h2>
            <p class="materi-p">Metode Operasi Baris Elementer (OBE) menyandingkan matriks asli berjejer dengan identitas dalam wadah partisi raksasa.</p>
            
            <div class="highlight-box">
                <b>Notasi Operasi Baris Elementer:</b><br>
                • [ A | I ] ➔ Lakukan serangkaian eliminasi Gauss-Jordan ➔ [ I | A<sup>-1</sup> ]
            </div>

            <div class="example-card">
                <span class="example-tag">Eksperimen Soal</span>
                <p class="example-q">Selesaikan tahapan reduksi matriks berikut menggunakan baris augmentasi:</p>
                <div class="matrix-block" style="margin-bottom:12px;">
                    <div class="matrix-bracket-left"></div>
                    <div class="matrix-grid" style="grid-template-columns: repeat(4, 25px);">
                        <div>1</div><div>2</div><div>1</div><div>0</div>
                        <div>0</div><div>1</div><div>-2</div><div>1</div>
                    </div>
                    <div class="matrix-bracket-right"></div>
                </div>
                <div class="sol-box">
                    <div class="sol-step"><b>Langkah target:</b> Bersihkan angka 2 pada entri baris 1 kolom 2 menggunakan instruksi: R<sub>1</sub> - 2R<sub>2</sub>.</div>
                    <div class="sol-step"><b>Kalkulasi Baris 1:</b><br>
                    • Kolom 1 ➔ 1 - 2(0) = 1<br>
                    • Kolom 2 ➔ 2 - 2(1) = 0<br>
                    • Kolom 3 ➔ 1 - 2(-2) = 5<br>
                    • Kolom 4 ➔ 0 - 2(1) = -2
                    </div>
                    <div class="sol-step"><b>Hasil Akhir Matriks:</b> <span class="ans-final">[[1, 0, 5, -2], [0, 1, -2, 1]]</span>.</div>
                </div>
            </div>
        </div>
    `,
    6: `
        <div class="materi-section">
            <h2 class="materi-title">6. Korelasi Nilai Determinan Terhadap Invers</h2>
            <p class="materi-p">Terdapat korelasi timbal-balik yang mengunci rasio nilai ruang antara matriks asal dengan ruang inversnya.</p>
            
            <div class="highlight-box">
                <b>Teorema Nilai Kebalikan Rasio:</b><br><br>
                <div style="font-family: monospace; font-size:14px; font-weight:700;">det(A<sup>-1</sup>) = 1 / det(A)</div>
            </div>

            <div class="example-card">
                <span class="example-tag">Eksperimen Soal</span>
                <p class="example-q">Diberikan struktur matriks P sebagai berikut. Carilah nilai dari determinan P<sup>-1</sup>!</p>
                <div class="matrix-block" style="margin-bottom:12px;">
                    <span style="margin-right:6px;">P =</span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>5</div><div>2</div><div>2</div><div>1</div></div><div class="matrix-bracket-right"></div>
                </div>
                <div class="sol-box">
                    <div class="sol-step"><b>Langkah 1:</b> Cari nilai determinan P asli ➔ det(P) = (5 · 1) - (2 · 2) = 5 - 4 = 1.</div>
                    <div class="sol-step"><b>Langkah 2:</b> Masukkan ke dalam aturan kebalikan rasio teorema.</div>
                    <div class="sol-step"><b>Kalkulasi:</b> det(P<sup>-1</sup>) = 1 / det(P) = 1 / 1 = <span class="ans-final">1</span>.</div>
                </div>
            </div>
        </div>
    `,
    7: `
        <div class="materi-section">
            <h2 class="materi-title">7. Implementasi SPL & Sistem Keamanan Kriptografi</h2>
            <p class="materi-p">Persamaan linear simultan dimodelkan ke dalam notasi matriks terikat untuk dipecah menggunakan invers kidal.</p>
            
            <div class="highlight-box">
                <b>Formulasi Komponen Vektor SPL:</b><br><br>
                <div class="matrix-block">
                    <span style="margin-right:4px;">A · X = B ➔ X = A<sup>-1</sup> · B</span>
                </div>
            </div>

            <div class="example-card">
                <span class="example-tag">Eksperimen Soal</span>
                <p class="example-q">Hitung nilai matriks variabel X menggunakan metode invers jika diketahui:</p>
                <div class="matrix-block" style="margin-bottom:12px;">
                    <span style="margin-right:6px;">A<sup>-1</sup> =</span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid"><div>3</div><div>-2</div><div>-1</div><div>1</div></div><div class="matrix-bracket-right"></div>
                    <span style="margin-left:10px; margin-right:6px;">dan B =</span>
                    <div class="matrix-bracket-left"></div><div class="matrix-grid" style="grid-template-columns: 28px;"><div>4</div><div>2</div></div><div class="matrix-bracket-right"></div>
                </div>
                <div class="sol-box">
                    <div class="sol-step"><b>Langkah 1:</b> Gunakan perkalian matriks baris dikali kolom (X = A<sup>-1</sup>B).</div>
                    <div class="sol-step"><b>Kalkulasi Baris 1:</b> (3 · 4) + (-2 · 2) = 12 - 4 = 8.</div>
                    <div class="sol-step"><b>Kalkulasi Baris 2:</b> (-1 · 4) + (1 · 2) = -4 + 2 = -2.</div>
                    <div class="sol-step"><b>Hasil Akhir Vektor Kolom X:</b> <span class="ans-final">[[8], [-2]]</span>.</div>
                </div>
            </div>
        </div>
    `
};

function renderMatrixHTML(elements, columns = 2) {
    const gridStyle = columns !== 2 ? `style="grid-template-columns: repeat(${columns}, minmax(25px, auto));"` : '';
    let divs = '';
    elements.forEach(el => { divs += `<div>${el}</div>`; });
    return `<div class="matrix-block" style="display:inline-flex; vertical-align:middle; margin:0 4px;"><div class="matrix-bracket-left"></div><div class="matrix-grid" ${gridStyle}>${divs}</div><div class="matrix-bracket-right"></div></div>`;
}

const masterQuizBank = {
    1: [
        { q: "Matriks yang seluruh elemennya bernilai nol disebut...", a: ["Matriks Identitas", "Matriks Skalar", "Matriks Nol", "Matriks Diagonal"], c: 2 },
        { q: "Matriks yang hanya memiliki satu baris saja disebut...", a: ["Matriks Baris", "Matriks Kolom", "Matriks Persegi", "Matriks Diagonal"], c: 0 },
        { q: "Jika sebuah matriks memiliki ordo 3x2, berapa banyak baris yang dimilikinya?", a: ["1", "2", "3", "6"], c: 2 },
        { q: "Matriks persegi adalah matriks yang memiliki ciri khas...", a: ["Semua elemennya 1", "Jumlah baris = jumlah kolom", "Hanya punya satu kolom", "Determinannya nol"], c: 1 },
        { q: "Manakah di bawah ini yang merupakan contoh bentuk matriks kolom?", a: [renderMatrixHTML([1, 2], 2), renderMatrixHTML([1, 2], 1), renderMatrixHTML([1, 0, 0, 1], 2), renderMatrixHTML([0, 0], 2)], c: 1 },
        { q: "Apa perbedaan utama antara matriks diagonal dan matriks skalar?", a: ["Matriks skalar elemen diagonal utamanya harus bernilai sama", "Matriks diagonal elemennya harus 1", "Matriks skalar hanya berordo 2x2", "Tidak ada perbedaan"], c: 0 },
        { q: "Pada matriks diagonal, elemen di luar diagonal utama dipastikan bernilai...", a: ["1", "Kelipatan 2", "Nol (0)", "Bebas"], c: 2 },
        { q: "Matriks skalar yang semua elemen diagonal utamanya bernilai tepat 1 disebut...", a: ["Matriks Nol", "Matriks Transpose", "Matriks Identitas", "Matriks Simetris"], c: 2 },
        { q: "Jika A adalah matriks persegi berordo 3x3, berapakah jumlah seluruh elemen diagonal utamanya?", a: ["1 elemen", "2 elemen", "3 elemen", "9 elemen"], c: 2 },
        { q: `Diberikan matriks diagonal D berordo 2x2 dengan nilai entri konstan. Matriks D = ${renderMatrixHTML([4, 0, 0, 4])} juga dapat disebut sebagai...`, a: ["Matriks Baris", "Matriks Skalar", "Matriks Identitas", "Matriks Kolom"], c: 1 },
        { q: "Jika entri matriks persegi A memenuhi aturan a<sub>ij</sub> = 0 untuk i > j, maka A disebut sebagai...", a: ["Matriks Diagonal", "Matriks Segitiga Atas", "Matriks Segitiga Bawah", "Matriks Simetris"], c: 1 },
        { q: "Jika sebuah matriks skalar berordo 3x3 memiliki nilai diagonal utama k = -2, berapakah hasil penjumlahan seluruh elemen pada matriks tersebut?", a: ["-2", "-6", "-18", "0"], c: 1 },
        { q: "Manakah pernyataan yang BENAR mengenai hubungan klasifikasi jenis matriks berikut?", a: ["Semua matriks persegi adalah matriks diagonal", "Semua matriks diagonal adalah matriks skalar", "Semua matriks identitas adalah matriks skalar", "Semua matriks skalar adalah matriks identitas"], c: 2 },
        { q: "Jika matriks A berordo mxn dan dilakukan operasi transpose menjadi A<sup>T</sup>, berapakah ordo dari matriks A<sup>T</sup>?", a: ["mxn", "nxm", "mxm", "nxn"], c: 1 },
        { q: "Karakteristik utama dari matriks simetris adalah elemen-elemennya memenuhi hubungan...", a: ["A = -A<sup>T</sup>", "A = A<sup>T</sup>", "A = I", "det(A) = 0"], c: 1 }
    ],
    2: [
        { q: `Hitung determinan dari matriks persegi ${renderMatrixHTML([1, 2, 3, 4])}!`, a: ["2", "-2", "10", "-10"], c: 1 },
        { q: "Rumus umum determinan matriks 2x2 jika diberikan susunan komponen adalah...", a: ["ab - cd", "ac - bd", "ad - bc", "ad + bc"], c: 2 },
        { q: "Berapakah nilai determinan dari sebarang Matriks Identitas berordo berapapun?", a: ["0", "1", "-1", "Tergantung ordo"], c: 1 },
        { q: "Jika determinan matriks A adalah 5, berapakah determinan dari matriks A<sup>T</sup> (transpose A)?", a: ["5", "-5", "1/5", "25"], c: 0 },
        { q: `Hitung nilai determinan dari matriks berikut: ${renderMatrixHTML([5, 0, 1, 2])}!`, a: ["0", "5", "10", "7"], c: 2 },
        { q: `Hitung determinan matriks M = ${renderMatrixHTML([-3, 2, -1, 4])}!`, a: ["-14", "-10", "10", "14"], c: 1 },
        { q: "Jika det(A) = 4 dan det(B) = -3, berapakah nilai dari det(AB)?", a: ["1", "12", "-12", "-7"], c: 2 },
        { q: "Diketahui matriks dengan variabel x memiliki determinan bernilai 4. Berapakah nilai x?", a: ["2", "3", "4", "5"], c: 2 },
        { q: "Jika matriks variabel memiliki determinan nol, nilai x yang memenuhi adalah...", a: ["2 atau -2", "4 atau -4", "8 atau -8", "16"], c: 1 },
        { q: `Berapakah nilai determinan dari matriks nol berikut: ${renderMatrixHTML([0, 0, 0, 0])}?`, a: ["1", "-1", "0", "Tidak terdefinisi"], c: 2 },
        { q: "Jika matriks A berordo 2x2 memiliki det(A) = 3, berapakah nilai determinan dari matriks 2A?", a: ["6", "12", "9", "18"], c: 1 },
        { q: `Berapakah determinan dari matriks segitiga atas berikut: ${renderMatrixHTML([2, 3, 5, 0, 4, 1, 0, 0, 3], 3)}?`, a: ["0", "9", "24", "12"], c: 2 },
        { q: "Jika det(A) = k, berapakah nilai det(A<sup>2</sup>)?", a: ["2k", "k<sup>2</sup>", "k", "1/k"], c: 1 },
        { q: "Jika matriks A berordo 3x3 memiliki det(A) = 2, berapakah determinan dari matriks -A?", a: ["2", "-2", "8", "-8"], c: 3 },
        { q: "Diberikan matriks A dan B persegi berordo sama. Jika det(AB) = 0, maka kesimpulan yang paling tepat adalah...", a: ["Haruslah det(A)=0 dan det(B)=0", "det(A)=0 atau det(B)=0", "Matriks A pasti sama dengan matriks B", "Matriks AB adalah matriks nol"], c: 1 }
    ],
    3: [
        { q: "Matriks yang tidak memiliki invers karena nilai determinannya nol disebut matriks...", a: ["Singular", "Non-singular", "Identitas", "Simetris"], c: 0 },
        { q: "Syarat mutlak agar suatu matriks persegi memiliki invers adalah...", a: ["det(A) = 0", "det(A) ≠ 0", "det(A) > 0", "det(A) = 1"], c: 1 },
        { q: "Jika matriks A dikalikan dengan inversnya (A<sup>-1</sup>), akan menghasilkan matriks...", a: ["Matriks Nol", "Matriks Transpose", "Matriks Identitas", "Matriks Semula"], c: 2 },
        { q: "Manakah di bawah ini yang tergolong sebagai matriks singular (determinannya nol)?", a: [renderMatrixHTML([1, 2, 3, 4]), renderMatrixHTML([2, 3, 4, 6]), renderMatrixHTML([1, 0, 0, 1]), renderMatrixHTML([2, 1, 1, 2])], c: 1 },
        { q: "Invers dari sebarang Matriks Identitas (I) adalah...", a: ["Matriks Nol", "Matriks I itu sendiri", "-I", "Tidak memiliki invers"], c: 1 },
        { q: "Sifat invers dari perkalian dua matriks (AB)<sup>-1</sup> secara urutan aturan setara dengan...", a: ["A<sup>-1</sup>B<sup>-1</sup>", "B<sup>-1</sup>A<sup>-1</sup>", "AB", "BA"], c: 1 },
        { q: "Tentukan nilai k agar matriks koefisien bersifat singular!", a: ["1", "2", "3", "4"], c: 3 },
        { q: "Jika matriks A memiliki invers, apakah matriks A<sup>T</sup> (transpose) juga pasti memiliki invers?", a: ["Pasti ya", "Pasti tidak", "Hanya jika ordo 2x2", "Tergantung elemen diagonal"], c: 0 },
        { q: "Jika (A<sup>-1</sup>)<sup>-1</sup> dioperasikan kembali, maka hasilnya akan menjadi...", a: ["A<sup>-1</sup>", "Matriks Identitas", "Matriks A", "Matriks Transpose"], c: 2 },
        { q: "Manakah pernyataan yang BENAR mengenai kedudukan invers?", a: ["Setiap matriks persegi pasti punya invers", "Hanya matriks non-persegi yang punya invers", "Matriks singular tidak memiliki invers", "Matriks identitas tidak memiliki invers"], c: 2 },
        { q: "Jika det(A) = 1/4, tentukan nilai determinan dari matriks inversnya, yaitu det(A<sup>-1</sup>)!", a: ["1/4", "-1/4", "4", "-4"], c: 2 },
        { q: "Diketahui sebuah matriks adalah matriks non-singular. Batas nilai x yang memenuhi adalah...", a: ["x = 0", "x ≠ 0", "x > 0", "x < 0"], c: 1 },
        { q: "Jika matriks A berordo 2x2 memiliki sifat A = A<sup>-1</sup>, maka nilai dari A<sup>2</sup> adalah...", a: ["Matriks Nol", "Matriks Identitas", "Matriks A", "2A"], c: 1 },
        { q: "Diberikan matriks A berordo 3x3 dengan det(A) = 2. Berapakah nilai det((2A)<sup>-1</sup>)?", a: ["1/2", "1/4", "1/16", "1/8"], c: 2 },
        { q: `Jika matriks A dan B saling invers, dan A = ${renderMatrixHTML([3, 2, 4, 3])}, berapakah determinan dari matriks B?`, a: ["1", "-1", "0", "2"], c: 0 }
    ],
    4: [
        { q: "Untuk matriks 2x2, komponen matriks adjoinnya diperoleh dengan cara...", a: ["Menukar elemen diagonal utama, serta mengubah tanda diagonal samping", "Menukar diagonal samping, serta mengubah tanda diagonal utama", "Mengubah semua elemen menjadi negatif", "Melakukan transpose tanpa ubah tanda"], c: 0 },
        { q: `Berapakah matriks adjoin dari matriks persegi ${renderMatrixHTML([1, 2, 3, 4])}?`, a: [renderMatrixHTML([4, -2, -3, 1]), renderMatrixHTML([4, 2, 3, 1]), renderMatrixHTML([-1, 2, 3, -4]), renderMatrixHTML([1, -2, -3, 4])], c: 0 },
        { q: `Adjoin dari matriks diagonal ${renderMatrixHTML([2, 0, 0, 5])} adalah...`, a: [renderMatrixHTML([5, 0, 0, 2]), renderMatrixHTML([2, 0, 0, 5]), renderMatrixHTML([-2, 0, 0, -5]), renderMatrixHTML([-5, 0, 0, -2])], c: 0 },
        { q: "Pada rumus invers analitis, bagian adjoin memiliki fungsi vital sebagai...", a: ["Pembagi nilai skalar", "Matriks pembentuk transformasi elemen", "Penentu matriks singular", "Pengganti matriks identitas"], c: 1 },
        { q: "Adjoin dari matriks identitas berordo 2x2 adalah...", a: ["Matriks Nol", "Matriks Identitas itu sendiri", "Matriks Negatif Identitas", "Matriks Transpose Diagonal"], c: 1 },
        { q: `Hitung invers dari matriks ${renderMatrixHTML([2, 5, 1, 3])} memakai adjoin!`, a: [renderMatrixHTML([3, -5, -1, 2]), renderMatrixHTML([3, 5, 1, 2]), renderMatrixHTML([-3, 5, 1, -2]), renderMatrixHTML([2, -1, -5, 3])], c: 0 },
        { q: `Berapakah adjoin dari matriks ${renderMatrixHTML([3, -2, 4, -1])}?`, a: [renderMatrixHTML([-1, 2, -4, 3]), renderMatrixHTML([-1, -2, 4, 3]), renderMatrixHTML([3, 4, -2, -1]), renderMatrixHTML([1, 2, -4, -3])], c: 0 },
        { q: "Jika determinan matriks A adalah 1, maka nilai matriks invers A<sup>-1</sup> dipastikan akan...", a: ["Sama dengan matriks adjoinnya", "Sama dengan matriks transposenya", "Menjadi matriks nol", "Tidak terdefinisi"], c: 0 },
        { q: `Carilah invers dari matriks berikut: ${renderMatrixHTML([5, 7, 2, 3])}!`, a: [renderMatrixHTML([3, -7, -2, 5]), renderMatrixHTML([3, 7, 2, 5]), renderMatrixHTML([-3, 7, 2, -5]), renderMatrixHTML([5, -2, -7, 3])], c: 0 },
        { q: `Diberikan matriks P = ${renderMatrixHTML([1, 2, 0, 1])}. Berapakah adjoin dari matriks P?`, a: [renderMatrixHTML([1, -2, 0, 1]), renderMatrixHTML([1, 2, 0, 1]), renderMatrixHTML([-1, 2, 0, -1]), renderMatrixHTML([1, 0, -2, 1])], c: 0 },
        { q: `Jika matriks A berordo 2x2 memiliki adjoin ${renderMatrixHTML([2, -3, -1, 4])}, berapakah bentuk matriks A awal?`, a: [renderMatrixHTML([4, 3, 1, 2]), renderMatrixHTML([2, 1, 3, 4]), renderMatrixHTML([4, -3, -1, 2]), renderMatrixHTML([2, 3, 1, 4])], c: 0 },
        { q: `Hitunglah nilai invers dari matriks ${renderMatrixHTML([4, 2, 5, 3])}!`, a: [renderMatrixHTML([1.5, -1, -2.5, 2]), renderMatrixHTML([3, -2, -5, 4]), renderMatrixHTML([1.5, 1, 2.5, 2]), renderMatrixHTML([0.5, -0.5, -1, 1.5])], c: 0 },
        { q: `Berapakah invers dari matriks diagonal ${renderMatrixHTML([0.5, 0, 0, 0.25])}?`, a: [renderMatrixHTML([2, 0, 0, 4]), renderMatrixHTML([0.5, 0, 0, 0.25]), renderMatrixHTML([-2, 0, 0, -4]), renderMatrixHTML([4, 0, 0, 2])], c: 0 },
        { q: `Jika invers dari matriks M adalah ${renderMatrixHTML([2, 1, 5, 3])}, berapakah determinan dari matriks adjoin M?`, a: ["1", "-1", "3", "2"], c: 0 },
        { q: "Secara teoretis untuk ordo 3x3, matriks adjoin dibentuk melalui tahap...", a: ["Melakukan transpose dari matriks kofaktor", "Melakukan minor lalu dikali determinan", "Menukar semua diagonal secara langsung", "Mengalikan matriks identitas dengan skalar"], c: 0 }
    ],
    5: [
        { q: "Kepanjangan dari metode OBE dalam transformasi matriks adalah...", a: ["Operasi Baris Elementer", "Operasi Basis Elektronik", "Ordo Baris Eliminasi", "Operasi Bilangan Elementer"], c: 0 },
        { q: "Manakah operasi berikut yang LEGAL dilakukan pada metode OBE?", a: ["Mengalikan baris dengan baris lain", "Menambahkan satu baris dengan kelipatan baris lain", "Membagi baris dengan angka nol", "Kuadratkan seluruh elemen baris"], c: 1 },
        { q: "Bentuk penulisan matriks gabungan antara matriks asli dengan identitas disebut...", a: ["Matriks Identitas Ganda", "Matriks Augmentasi (Perluasan)", "Matriks Transpose Terikat", "Matriks Kofaktor"], c: 1 },
        { q: "Notasi OBE 'R<sub>1</sub> ↔ R<sub>2</sub>' mengandung instruksi arti...", a: ["Kalikan baris 1 dengan baris 2", "Tukarkan posisi baris 1 dengan baris 2", "Tambahkan baris 1 ke baris 2", "Kurangkan baris 1 dengan baris 2"], c: 1 },
        { q: "Pada eliminasi Gauss-Jordan, target utama OBE adalah mengubah matriks [A | I] menjadi...", a: ["[I | A<sup>-1</sup>]", "[0 | I]", "[A<sup>-1</sup> | A]", "[I | 0]"], c: 0 },
        { q: "Manakah operasi baris berikut yang DILARANG keras dalam aturan teknik OBE?", a: ["Mengalikan sebuah baris dengan skalar negatif", "Mengalikan sebuah baris dengan konstanta nol (0)", "Menukar urutan baris atas bawah", "Mengurangi baris dengan kelipatan baris lain"], c: 1 },
        { q: `Jika dilakukan operasi R<sub>2</sub> - 2R<sub>1</sub> pada matriks ${renderMatrixHTML([1, 3, 2, 8])}, berapakah baris ke-2 yang baru?`, a: [renderMatrixHTML([0, 2], 2), renderMatrixHTML([2, 8], 2), renderMatrixHTML([0, 14], 2), renderMatrixHTML([0, 5], 2)], c: 0 },
        { q: "Notasi OBE '3R<sub>1</sub>' memiliki makna operasional yaitu...", a: ["Tambahkan angka 3 di baris 1", "Kalikan seluruh elemen di baris 1 dengan skalar 3", "Duplikat baris 1 sebanyak 3 kali", "Pindahkan baris 1 ke baris 3"], c: 1 },
        { q: `Pada matriks ${renderMatrixHTML([1, 5, 0, 2])}, instruksi terbaik untuk menjadikan elemen berangka 2 menjadi 1 utama adalah...`, a: ["R<sub>2</sub> - 2", "1/2 · R<sub>2</sub>", "R<sub>2</sub> ↔ R<sub>1</sub>", "R<sub>2</sub> - R<sub>1</sub>"], c: 1 },
        { q: "Jika baris pertama adalah [1, 2] and baris kedua [0, 1], maka operasi R<sub>1</sub> - 2R<sub>2</sub> menghasilkan R<sub>1</sub>...", a: [renderMatrixHTML([1, 0], 2), renderMatrixHTML([1, 2], 2), renderMatrixHTML([0, 0], 2), renderMatrixHTML([1, -2], 2)], c: 0 },
        { q: "Saat mencari invers dengan OBE, jika di tengah jalan terbentuk satu baris berangka nol semua pada sisi kiri matriks augmentasi, artinya...", a: ["Perhitungan selesai", "Matriks tidak memiliki invers (singular)", "Matriks memiliki invers tak hingga", "Harus menukar baris lagi"], c: 1 },
        { q: `Diberikan matriks augmentasi ${renderMatrixHTML([1, 2, 1, 0, 3, 8, 0, 1], 4)}. Operasi OBE pertama yang tepat untuk mengeliminasi angka 3 menjadi 0 adalah...`, a: ["R<sub>2</sub> - 3R<sub>1</sub>", "R<sub>1</sub> - 3R<sub>2</sub>", "R<sub>2</sub> + 3R<sub>1</sub>", "1/3 · R<sub>2</sub>"], c: 0 },
        { q: `Setelah menjalankan operasi R<sub>2</sub> - 3R<sub>1</sub> pada matriks berafiliasi ${renderMatrixHTML([1, 2, 1, 0, 3, 8, 0, 1], 4)}, bentuk baris ke-2 berubah menjadi...`, a: [renderMatrixHTML([0, 2, -3, 1], 4), renderMatrixHTML([0, 2, 3, 1], 4), renderMatrixHTML([0, 14, -3, 1], 4), renderMatrixHTML([3, 2, 1, 0], 4)], c: 0 },
        { q: "Mengapa pembagian atau perkalian suatu baris dengan angka 0 dilarang dalam metode operasi baris elementer?", a: ["Karena membuat nilai matriks terlalu besar", "Karena merusak informasi sistem linear dan tidak memiliki operasi balik", "Karena menghasilkan bilangan imajiner", "Hanya aturan kesepakatan tanpa alasan logis"], c: 1 },
        { q: "Jika matriks berordo 3x3 diinverskan dengan OBE, berapakah jumlah baris identitas pembanding di sisi kanan wadah augmentasi awal?", a: ["1 baris", "2 baris", "3 baris", "9 baris"], c: 2 }
    ],
    6: [
        { q: "Bagaimanakah bunyi teorema korelasi nilai determinan terhadap invers?", a: ["det(A<sup>-1</sup>) = det(A)", "det(A<sup>-1</sup>) = 1 / det(A)", "det(A<sup>-1</sup>) = -det(A)", "det(A<sup>-1</sup>) = 0"], c: 1 },
        { q: "Jika det(A) = 2, berapakah nilai dari determinan matriks inversnya det(A<sup>-1</sup>)?", a: ["2", "-2", "1/2", "4"], c: 2 },
        { q: "Jika det(A<sup>-1</sup>) = 5, berapakah nilai determinan dari matriks asal det(A)?", a: ["5", "1/5", "-5", "25"], c: 1 },
        { q: "Berapakah hasil perkalian antara nilai det(A) dengan det(A<sup>-1</sup>)?", a: ["0", "Tergantung matriksnya", "1", "-1"], c: 2 },
        { q: "Jika matriks P memiliki determinan bernilai 1, berapakah determinan dari P<sup>-1</sup>?", a: ["1", "-1", "0", "Tak hingga"], c: 0 },
        { q: "Diketahui matriks A memiliki det(A) = -3. Berapakah nilai dari det(A<sup>-1</sup>)?", a: ["3", "-3", "1/3", "-1/3"], c: 3 },
        { q: "Jika det(A) = 4, hitunglah nilai determinan dari (A<sup>2</sup>)<sup>-1</sup>!", a: ["16", "8", "1/16", "1/8"], c: 2 },
        { q: "Jika det(A<sup>-1</sup>) = -1/2, berapakah nilai determinan dari matriks asalnya?", a: ["2", "-2", "1/2", "-1/2"], c: 1 },
        { q: "Diketahui det(AB) = 12 dan det(B) = 3. Berapakah nilai determinan dari A<sup>-1</sup>?", a: ["4", "1/4", "36", "1/36"], c: 1 },
        { q: "Jika matriks M bersifat singular, berapakah nilai dari teorema rasio 1/det(M)?", a: ["0", "1", "Tidak terdefinisi (pembagian nol)", "Tak hingga"], c: 2 },
        { q: "Jika matriks berordo 2x2 memiliki det(A) = 3, berapakah nilai skalar determinan dari invers matriks duakalinya, yaitu det((2A)<sup>-1</sup>)?", a: ["1/6", "1/12", "1/3", "4/3"], c: 1 },
        { q: "Diketahui det(A<sup>T</sup>) = 5. Berapakah nilai determinan dari invers matriks A tersebut?", a: ["5", "-5", "1/5", "25"], c: 2 },
        { q: "Jika det(A) = k dan det(B) = m, berapakah nilai dari formulasi rumusan det(A<sup>-1</sup> · B<sup>-1</sup>)?", a: ["k · m", "1 / (k · m)", "k / m", "m / k"], c: 1 },
        { q: "Diberikan persamaan matriks A = B<sup>-1</sup>. Jika nilai det(A) = 0.25, berapakah nilai det(B)?", a: ["0.25", "4", "-4", "1"], c: 1 },
        { q: "Jika matriks persegi berordo 3x3 memiliki sifat det(A<sup>-1</sup>) = det(A), berapakah nilai mutlak determinan A yang mungkin?", a: ["Hanya 1", "Hanya -1", "1 atau -1", "Hanya 0"], c: 2 }
    ],
    7: [
        { q: "Jika sistem persamaan linear (SPL) diubah ke matriks AX = B, komponen X merepresentasikan...", a: ["Matriks koefisien angka", "Matriks variabel dinamis", "Matriks konstanta hasil", "Matriks identitas"], c: 1 },
        { q: "Formulasi mutlak untuk memecah nilai variabel X pada sistem AX = B menggunakan aturan invers adalah...", a: ["X = B · A<sup>-1</sup>", "X = A<sup>-1</sup> · B", "X = A · B", "X = B / A"], c: 1 },
        { q: "Sistem enkripsi/keamanan pesan klasik yang memanfaatkan operasi perkalian & invers matriks adalah...", a: ["Hill Cipher", "RSA Algorithm", "AES Key", "Substitusi Caesar"], c: 0 },
        { q: "Pada pemodelan matriks AX = B, bagian matriks B diisi oleh susunan komponen...", a: ["Variabel x dan y", "Angka koefisien depan variabel", "Nilai konstanta di kanan kesamaan", "Angka diagonal utama"], c: 2 },
        { q: "Jika invers dari matriks koefisien tidak ada (singular), maka sistem persamaan linear tersebut...", a: ["Pasti punya 1 solusi unik", "Tidak memiliki solusi unik (bisa tak hingga / tidak ada solusi)", "Punya tepat 2 solusi", "Dapat diselesaikan secara instan"], c: 1 },
        { q: `Diketahui A<sup>-1</sup> = ${renderMatrixHTML([2, -1, -5, 3])} dan B = ${renderMatrixHTML([4, 2], 1)}. Hitung matriks variabel X = A<sup>-1</sup>B!`, a: [renderMatrixHTML([6, -14], 1), renderMatrixHTML([6, 14], 1), renderMatrixHTML([-6, -14], 1), renderMatrixHTML([2, 4], 1)], c: 0 },
        { q: "Sistem persamaan {2x + 3y = 5, 1x + 2y = 3} jika diubah ke bentuk matriks AX = B menjadi...", a: [`${renderMatrixHTML([2, 3, 1, 2])} · ${renderMatrixHTML(['x', 'y'], 1)} = ${renderMatrixHTML([5, 3], 1)}`, `${renderMatrixHTML([2, 1, 3, 2])} · ${renderMatrixHTML(['x', 'y'], 1)} = ${renderMatrixHTML([5, 3], 1)}`, `${renderMatrixHTML([5, 3, 2, 1])} · ${renderMatrixHTML(['x', 'y'], 1)} = ${renderMatrixHTML([2, 3], 1)}`, `${renderMatrixHTML([2, 3, 1, 2])} · ${renderMatrixHTML([5, 3], 1)} = ${renderMatrixHTML(['x', 'y'], 1)}`], c: 0 },
        { q: "Pada kriptografi Hill Cipher, untuk mengembalikan pesan rahasia (dekripsi) menjadi teks asli, kita wajib mengalikan matriks cipher dengan...", a: ["Matriks kunci awal", "Invers dari matriks kunci", "Matriks identitas kunci", "Matriks transpose kunci"], c: 1 },
        { q: "Jika susunan SPL menghasilkan matriks koefisien dengan determinan sama dengan nol, metode mana yang gagal memberikan solusi unik?", a: ["Metode Invers Matriks", "Metode Grafis", "Metode Substitusi", "Semua jawaban benar"], c: 0 },
        { q: `Diketahui matriks variabel X = ${renderMatrixHTML(['x', 'y'], 1)} didapat dari hasil perkalian ${renderMatrixHTML([1, 0, -2, 1])} · ${renderMatrixHTML([3, 5], 1)}. Berapakah nilai variabel x?`, a: ["3", "5", "-1", "0"], c: 0 },
        { q: `Selesaikan nilai variabel vektor X jika diketahui A<sup>-1</sup> = ${renderMatrixHTML([3, -2, -1, 1])} dan B = ${renderMatrixHTML([5, 2], 1)}!`, a: [renderMatrixHTML([11, -3], 1), renderMatrixHTML([11, 3], 1), renderMatrixHTML([-11, -3], 1), renderMatrixHTML([1, 1], 1)], c: 0 },
        { q: `Dalam enkripsi Hill Cipher 2x2, mengapa matriks kunci K = ${renderMatrixHTML([2, 3, 4, 6])} dilarang keras untuk digunakan?`, a: ["Karena elemen-elemennya bilangan genap", "Karena determinannya nol (singular) sehingga pesan tidak bisa didekripsi kembali", "Karena matriks persegi", "Karena terlalu mudah ditebak"], c: 1 },
        { q: "Jika sistem persamaan linear dirumuskan dalam bentuk matriks terbalik XA = B, bagaimanakah cara mencari matriks X?", a: ["X = A<sup>-1</sup> · B", "X = B · A<sup>-1</sup>", "X = B · A", "X = A · B<sup>-1</sup>"], c: 1 },
        { q: `Diketahui hasil dekripsi melahirkan vektor X = ${renderMatrixHTML(['x', 'y'], 1)} = ${renderMatrixHTML([8, -2], 1)}. Jika variabel tersebut merepresentasikan sistem harga barang, kesimpulan linear yang janggal adalah...`, a: ["Nilai x bernilai positif", "Nilai y bernilai negatif (tidak realistis dalam konteks harga riil)", "Sistem memiliki solusi unik", "Matriks koefisien non-singular"], c: 1 },
        { q: "Untuk sistem SPL tiga variabel (3x3) berwujud AX = B, jika dipecah menggunakan metode Cramer ataupun invers, prasyarat utama determinan matriks utama A adalah...", a: ["|A| harus sama dengan 1", "|A| harus bernilai ganjil", "|A| harus tidak sama dengan nol (non-singular)", "|A| harus bernilai nol"], c: 2 }
    ]
};

let activeTopic = 1;
let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];

window.onload = function() {
    
    const styleFix = document.createElement('style');
    styleFix.innerHTML = `
        .page-view {
            overflow-y: auto !important; 
            overflow-x: hidden !important;
            max-height: 100vh !important;
            -webkit-overflow-scrolling: touch !important;
        }
        .css-hidden {
            display: none !important;
            pointer-events: none !important;
        }
    `;
    document.head.appendChild(styleFix);
    
    window.switchPage = function(pageId) {
        document.querySelectorAll(".page-view").forEach(view => {
            view.classList.add("css-hidden");
            view.classList.remove("active-page");
        });
        
        const targetPage = document.getElementById(`page-${pageId}`);
        if(targetPage) {
            targetPage.classList.remove("css-hidden");
            targetPage.scrollTop = 0;
            setTimeout(() => { targetPage.classList.add("active-page"); }, 20);
        }
    };

    window.selectMateri = function(topicNum) {
        activeTopic = topicNum;
        document.getElementById("materi-badge-top").innerText = `Topik Ke-${topicNum < 10 ? '0' + topicNum : topicNum}`;
        document.getElementById("materi-render-target").innerHTML = materiData[topicNum] || "Konten materi sedang dikembangkan.";
        
        const videoInfo = youtubeData[topicNum];
        document.getElementById("youtube-title").innerText = videoInfo.title;
        
        // --- BAGIAN PERBAIKAN LINK UTAMA YOUTUBE ---
        const linkBtn = document.getElementById("youtube-link-btn");
        linkBtn.setAttribute("href", videoInfo.url);
        linkBtn.setAttribute("target", "_blank"); // Buka otomatis di tab browser baru
        linkBtn.setAttribute("rel", "noopener noreferrer"); // Keamanan web tambahan
        
        // Memutus rantai klik (bubbling) agar tidak bentrok dengan pembungkus menu parent
        linkBtn.onclick = function(e) {
            e.stopPropagation();
        };
        
        document.getElementById("materi-quiz-trigger").onclick = () => { buildQuizForTopic(topicNum); };
        switchPage('materi');
    };

    window.buildQuizForTopic = function(topicNum) {
        selectedQuestions = [...masterQuizBank[topicNum]];
        currentQuestionIndex = 0;
        score = 0;
        
        document.getElementById("quiz-topic-title").innerText = `Evaluasi: ${youtubeData[topicNum].title}`;
        document.getElementById("result-box").classList.add("css-hidden");
        document.getElementById("quiz-box").classList.remove("css-hidden");
        
        switchPage('kuis');
        showQuestion();
    };

    window.showQuestion = function() {
        document.getElementById("next-btn").classList.add("css-hidden");
        document.getElementById("quiz-feedback").innerText = "";
        
        const qData = selectedQuestions[currentQuestionIndex];
        document.getElementById("quiz-progress").innerText = `Soal ${currentQuestionIndex + 1}/${selectedQuestions.length}`;
        document.getElementById("question-text").innerHTML = qData.q;

        const optionsBox = document.getElementById("options-box");
        optionsBox.innerHTML = "";

        qData.a.forEach((opt, index) => {
            const btn = document.createElement("button");
            btn.className = "opt-btn";
            btn.style.display = "inline-flex";
            btn.style.alignItems = "center";
            btn.style.justifyContent = "center";
            btn.innerHTML = opt;
            btn.onclick = () => checkAnswer(index, qData.c, btn);
            optionsBox.appendChild(btn);
        });
        
        const quizPage = document.getElementById("page-kuis");
        if(quizPage) quizPage.scrollTop = 0;
    };

    window.checkAnswer = function(chosenIdx, correctIdx, element) {
        document.querySelectorAll("#options-box .opt-btn").forEach(btn => btn.disabled = true);
        if (chosenIdx === correctIdx) {
            element.classList.add("correct");
            document.getElementById("quiz-feedback").innerHTML = "<span style='color:#db2777;'>Tepat!</span>";
            score++;
        } else {
            element.classList.add("wrong");
            document.getElementById("quiz-feedback").innerHTML = "<span style='color:#7c3aed;'>❌ Tidak Tepat!</span>";
        }
        document.getElementById("next-btn").classList.remove("css-hidden");
    };

    window.nextQuestion = function() {
        currentQuestionIndex++;
        if (currentQuestionIndex < selectedQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    };

    window.showResult = function() {
        document.getElementById("quiz-box").classList.add("css-hidden");
        const finalGrade = Math.round((score / selectedQuestions.length) * 100);
        document.getElementById("res-correct").innerText = `${score} / ${selectedQuestions.length}`;
        document.getElementById("res-grade").innerText = finalGrade;
        document.getElementById("result-box").classList.remove("css-hidden");
    };

    window.retakeQuiz = function() {
        buildQuizForTopic(activeTopic);
    };
};