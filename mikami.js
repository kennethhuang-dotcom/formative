document.querySelectorAll('.buy-btn').forEach(button => {
    button.addEventListener('click', function() {
        const item = this.parentElement.querySelector('h3').innerText;
        alert("Berhasil! " + item + " telah ditambahkan ke pesanan.");
    });
});

document.getElementById('regForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nama = this.querySelector('input[type="text"]').value;
    alert("Terima kasih, " + nama + ". Pendaftaran berhasil!");
    this.reset();
});

document.querySelectorAll('.submenu a').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});