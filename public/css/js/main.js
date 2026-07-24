// Scroll Halus

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(

            this.getAttribute("href")

        ).scrollIntoView({

            behavior:"smooth"

        });

    });

});

// Preview Gambar

function previewImage(input){

    if(input.files && input.files[0]){

        const reader=new FileReader();

        reader.onload=function(e){

            const img=document.getElementById("preview");

            if(img){

                img.src=e.target.result;

            }

        }

        reader.readAsDataURL(input.files[0]);

    }

}

// Konfirmasi Hapus

function confirmDelete(){

    return confirm(

        "Yakin ingin menghapus foto ini?"

    );

}

// Notifikasi

function showMessage(text){

    alert(text);

}

// ===========================
// Preview Modal
// ===========================

function openImage(img){

    const modalImg=document.getElementById("modalImage");

    if(!modalImg) return;

    modalImg.src=img.src;

    const modal=new bootstrap.Modal(

        document.getElementById("previewModal")

    );

    modal.show();

}

// ===========================
// Ganti Foto Utama
// ===========================

function gantiFoto(img){

    const utama=document.getElementById("mainImage");

    if(!utama) return;

    utama.src=img.src;

}

// ===========================
// Download Foto
// ===========================

function downloadFoto(){

    const gambar=document.getElementById("mainImage");

    if(!gambar) return;

    const link=document.createElement("a");

    link.href=gambar.src;

    link.download="foto-kegiatan";

    link.click();

}

// ===========================
// Share
// ===========================

function bagikanFoto(){

    if(navigator.share){

        navigator.share({

            title:"Website OSIS",

            text:"Lihat Dokumentasi Kegiatan",

            url:window.location.href

        });

    }else{

        navigator.clipboard.writeText(

            window.location.href

        );

        alert("Link berhasil disalin.");

    }

}

// ===========================
// Search Tabel
// ===========================

const search=document.getElementById("search");

if(search){

search.addEventListener("keyup",function(){

const keyword=this.value.toLowerCase();

document.querySelectorAll("tbody tr")

.forEach(row=>{

row.style.display=

row.innerText.toLowerCase()

.includes(keyword)

? ""

: "none";

});

});

}

// ===========================
// Back To Top
// ===========================

const topButton=document.getElementById("backTop");

if(topButton){

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

});

topButton.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

}

// ===========================
// Loading
// ===========================

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

if(loader){

loader.style.display="none";

}

});

// ===========================
// Fade Animation
// ===========================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".fade-up")

.forEach(el=>observer.observe(el));