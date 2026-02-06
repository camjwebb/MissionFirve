//Cameron Webb, site.js

// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.
// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

$(document).ready(function () {
    // Only run calculator code if we're on the calculator page
    if ($('#calculateBtn').length > 0) {
        console.log("Calculator script loaded!"); // Debug line

        // Constants
        const HOURLY_RATE = 75.00;

        // Function to validate hours input
        function validateHours(hours) {
            // Clear previous error
            $('#hoursError').text('').hide();
            $('#hoursInput').removeClass('is-invalid');

            // Check if empty
            if (hours === '' || hours === null) {
                showError('Please enter the number of hours.');
                return false;
            }

            // Convert to number
            const hoursNum = parseFloat(hours);

            // Check if it's a valid number
            if (isNaN(hoursNum)) {
                showError('Please enter a valid number.');
                return false;
            }

            // Check if it's positive
            if (hoursNum <= 0) {
                showError('Please enter a positive number of hours.');
                return false;
            }

            // Check if it's reasonable (optional - max 100 hours)
            if (hoursNum > 100) {
                showError('Please enter a reasonable number of hours (maximum 100).');
                return false;
            }

            return true;
        }

        // Function to show error message
        function showError(message) {
            $('#hoursError').text(message).show();
            $('#hoursInput').addClass('is-invalid');
        }

        // Function to calculate total
        function calculateTotal() {
            console.log("Calculate button clicked!"); // Debug line

            const hours = $('#hoursInput').val();
            console.log("Hours entered:", hours); // Debug line

            // Validate input
            if (!validateHours(hours)) {
                $('#totalOutput').val('0.00');
                return;
            }

            // Calculate total
            const hoursNum = parseFloat(hours);
            const total = hoursNum * HOURLY_RATE;

            console.log("Total calculated:", total); // Debug line

            // Display result with animation
            $('#totalOutput').val(total.toFixed(2));

            // Add success animation
            $('.result-section').addClass('highlight-result');
            setTimeout(function () {
                $('.result-section').removeClass('highlight-result');
            }, 1000);
        }

        // Event listener for calculate button
        $('#calculateBtn').on('click', function () {
            console.log("Button click event fired"); // Debug line
            calculateTotal();
        });

        // Event listener for Enter key in hours input
        $('#hoursInput').on('keypress', function (e) {
            if (e.which === 13) { // Enter key
                calculateTotal();
            }
        });

        // Clear error when user starts typing
        $('#hoursInput').on('input', function () {
            $('#hoursError').text('').hide();
            $('#hoursInput').removeClass('is-invalid');
        });
    }
});
// Write your JavaScript code.
