$(document).ready(function () {
    console.log("Klinik Ummat Script Loaded via jQuery!");

    $('#login-form').submit(function (e) {
        e.preventDefault();
        const username = $('#username').val();
        const password = $('#password').val();

        if (username && password) {
            alert('Login Berhasil! Mengalihkan ke Dashboard...');
            window.location.href = 'dashboard.html';
        } else {
            alert('Mohon isi username dan password.');
        }
    });

    // --- CLICK EVENTS  ---
    $('#reset-btn').click(function (e) {
        e.preventDefault();
        const email = $('#email').val();
        if (email) {
            $('#reset-msg').text('Link reset password telah dikirim ke: ' + email).fadeIn();
            $('#email').val('');
        } else {
            alert('Mohon isi email terlebih dahulu.');
        }
    });

    $('#purchase-btn').click(function (e) {
        if (!$('#confirm-check').is(':checked')) {
            e.preventDefault();
            alert('Mohon centang konfirmasi pesanan.');
        } else {
            // Get Order Details
            const itemText = $('#item-select option:selected').text();
            const price = $('#item-select option:selected').data('price');
            const qty = $('#quantity').val();
            const total = price * qty;
            const date = new Date().toLocaleDateString('id-ID', {
                day: 'numeric', month: 'long', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
            });

            const historyItem = `
                <div style="background: white; border: 1px solid #eee; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h4 style="margin: 0; color: var(--green-dark);">${itemText}</h4>
                        <p style="margin: 0.5rem 0 0; font-size: 0.9rem; color: #666;">${date}</p>
                        <p style="margin: 0; font-size: 0.9rem;">Qty: ${qty} | Total: <strong>Rp ${total.toLocaleString('id-ID')}</strong></p>
                    </div>
                    <span style="background: #e6fffa; color: #20a86b; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem; font-weight: bold;">Berhasil</span>
                </div>
            `;

            const historyContainer = $('#history-tab');
            if (historyContainer.find('p:contains("Belum ada riwayat")').length > 0) {
                historyContainer.empty();
            }
            historyContainer.prepend(historyItem);
            $('.tab-link[data-tab="history-tab"]').click();
            alert('Terima kasih! Pesanan Anda berhasil dibuat.');

            $('#purchasing-form')[0].reset();
            $('#quantity').prop('disabled', true);
            $('#total-price').text('Rp 0');
        }
    });

    // --- CHANGE EVENT ---
    $('#item-select').change(function () {
        const selectedOption = $(this).find('option:selected');
        const price = selectedOption.data('price');
        const quantity = $('#quantity').val();

        if (price > 0) {
            $('#quantity').prop('disabled', false);
            updateTotal(price, quantity);
        } else {
            $('#quantity').prop('disabled', true).val(1);
            $('#total-price').text('Rp 0');
        }
    });

    $('#quantity').on('change keyup', function () {
        const selectedOption = $('#item-select').find('option:selected');
        const price = selectedOption.data('price');
        const quantity = $(this).val();
        updateTotal(price, quantity);
    });

    function updateTotal(price, quantity) {
        if (price && quantity) {
            const total = price * quantity;
            $('#total-price').text('Rp ' + total.toLocaleString('id-ID'));
        }
    }

    // --- MOUSE MOVE EVENT ---
    $('#promo-box').mousemove(function (e) {
        const boxOffset = $(this).offset();
        const relX = e.pageX - boxOffset.left;
        const relY = e.pageY - boxOffset.top;
        $('#promo-text').show();
        const red = Math.min(255, Math.floor(relX / 2));
        const green = Math.min(255, Math.floor(relY / 2));
        $(this).css('border-color', `rgb(${red}, ${green}, 100)`);
    });

    $('#promo-box').mouseleave(function () {
        $('#promo-text').hide();
        $(this).css('border-color', 'var(--green)');
    });


    // --- KEYPRESS EVENT ---

    $('input[type="tel"]').keypress(function (e) {
        if (e.which < 48 || e.which > 57) {
            e.preventDefault();
            $(this).addClass('error-shake');
            setTimeout(() => $(this).removeClass('error-shake'), 300);
        }
    });
    $('<style>.error-shake { animation: shake 0.3s; } @keyframes shake { 0% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } 100% { transform: translateX(0); } }</style>').appendTo('head');


    // --- FOCUS EVENT ---
    $('input, textarea, select').focus(function () {
        $(this).css({
            'background-color': '#e8f0fe',
            'border-color': '#20a86b',
            'box-shadow': '0 0 8px rgba(32,168,107,0.3)'
        });
    });

    $('input, textarea, select').blur(function () {
        $(this).css({
            'background-color': '',
            'border-color': '',
            'box-shadow': ''
        });
    });


    $('.tab-link').click(function () {
        const tabId = $(this).data('tab');
        $('.tab-link').removeClass('active');
        $('.tab-content').removeClass('active');
        $(this).addClass('active');
        $('#' + tabId).addClass('active');
    });

});
