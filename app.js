// app.js
let genreAktif = 'semua';
let jumlahKeranjang = 0;

function renderBuku(bukuMenampilkan) {
  const container = document.getElementById('book-container');
  container.innerHTML = ''; 

  if (bukuMenampilkan.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-gray-500 py-8">Buku tidak ditemukan.</p>`;
    return;
  }

  bukuMenampilkan.forEach(buku => {
    const card = document.createElement('div');
    card.className = "bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden text-sm";
    
    card.innerHTML = `
      <div class="h-48 bg-blue-100 flex items-center justify-center p-4 text-center border-b border-gray-100 font-bold text-blue-600 relative">
        <span class="uppercase text-xs tracking-widest bg-blue-200 text-blue-800 px-2 py-0.5 rounded absolute top-2 left-2">${buku.genre}</span>
        ${buku.judul_buku}
      </div>
      
      <div class="p-3 flex-grow flex flex-col justify-between">
        <div>
          <h3 class="font-bold text-gray-900 text-base line-clamp-2 leading-tight mb-1">${buku.judul_buku}</h3>
          <p class="text-xs text-gray-600">Penulis: <span class="font-medium">${buku.penulis}</span></p>
          <p class="text-xs text-gray-500 mb-2">Penerbit: ${buku.penerbit}</p>
        </div>
        
        <div>
          <p class="text-blue-600 font-bold text-base mb-1">Rp ${buku.harga.toLocaleString('id-ID')}</p>
          <p class="text-xs text-gray-500 mb-3" id="stok-${buku.id}">Stok: ${buku.stok_buku}</p>
          
          <button onclick="tambahKeKeranjang(${buku.id})" ${buku.stok_buku === 0 ? 'disabled' : ''} 
            id="btn-${buku.id}"
            class="w-full py-1.5 text-center bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition">
            ${buku.stok_buku === 0 ? 'Habis' : 'Masukkan Keranjang'}
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function filterGenre(genre) {
  genreAktif = genre;
  document.getElementById('search-input').value = ''; // Kosongkan kolom cari saat beralih genre
  
  if (genre === 'semua') {
    renderBuku(daftarBuku);
  } else {
    const hasilFilter = daftarBuku.filter(buku => buku.genre === genre);
    renderBuku(hasilFilter);
  }
}

// FITUR PENCARIAN (Sudah Diperbaiki)
function cariBuku() {
  const keyword = document.getElementById('search-input').value.toLowerCase();
  
  // Jika kolom pencarian kosong, kembalikan ke filter genre yang sedang aktif
  if (keyword === "") {
    filterGenre(genreAktif);
    return;
  }

  const hasilCari = daftarBuku.filter(buku => {
    // Mencari secara menyeluruh (Judul, Penulis, Penerbit) menggunakan .includes() sesuai Soal 4
    return buku.judul_buku.toLowerCase().includes(keyword) || 
           buku.penulis.toLowerCase().includes(keyword) || 
           buku.penerbit.toLowerCase().includes(keyword);
  });
  
  renderBuku(hasilCari);
}

function tambahKeKeranjang(idBuku) {
  const buku = daftarBuku.find(b => b.id === idBuku);
  
  if (buku && buku.stok_buku > 0) {
    buku.stok_buku--;
    jumlahKeranjang++;
    
    document.getElementById('cart-counter').innerText = jumlahKeranjang;
    
    const textStok = document.getElementById(`stok-${idBuku}`);
    const btnKeranjang = document.getElementById(`btn-${idBuku}`);
    
    if (textStok) textStok.innerText = `Stok: ${buku.stok_buku}`;
    
    if (buku.stok_buku === 0 && btnKeranjang) {
      btnKeranjang.innerText = 'Habis';
      btnKeranjang.disabled = true;
      btnKeranjang.className = "w-full py-1.5 text-center bg-gray-300 text-white font-semibold rounded cursor-not-allowed transition";
    }
  }
}

window.onload = () => {
  renderBuku(daftarBuku);
};