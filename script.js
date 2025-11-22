$(document).ready(function () {
    $(".btn, .download-btn").hover(
        function () { $(this).css("transform", "scale(1.08)"); },
        function () { $(this).css("transform", "scale(1)"); }
    );
});
