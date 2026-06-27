$(document).ready(function () {
    // Menu mobile
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        var icon = $('#mobile_btn').find('i');
        if (icon.hasClass('fa-bars')) {
            icon.removeClass('fa-bars').addClass('fa-xmark');
        } else {
            icon.removeClass('fa-xmark').addClass('fa-bars');
        }
    });

    // Constelação interativa
    document.querySelectorAll('.star-group').forEach(function(star) {
        star.addEventListener('mouseenter', function(e) {
            var date = this.getAttribute('data-date');
            var msg  = this.getAttribute('data-msg');
            var card = document.getElementById('starCard');
            card.querySelector('.star-card-date').textContent = date;
            card.querySelector('.star-card-msg').textContent  = msg;
            card.style.display = 'block';
        });

        star.addEventListener('mousemove', function(e) {
            var card  = document.getElementById('starCard');
            var shape = document.querySelector('.shape').getBoundingClientRect();
            var x = e.clientX - shape.left + 15;
            var y = e.clientY - shape.top  - 60;
            card.style.left = x + 'px';
            card.style.top  = y + 'px';
        });

        star.addEventListener('mouseleave', function() {
            document.getElementById('starCard').style.display = 'none';
        });
    });
});