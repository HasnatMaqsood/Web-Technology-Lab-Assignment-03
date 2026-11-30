
// Wait until the HTML document is fully loaded
$(document).ready(function () {

    // Run this function when the form is submitted
    $('#productForm').submit(function (event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get values from the input fields
        let name = $('#name').val().trim();
        let price = $('#price').val();
        let description = $('#description').val().trim();

        // Check whether any field is empty
        if (name === '' || price === '' || description === '') {
            $('#message').text('Please fill all fields.');
            return;
        }

        // Check whether price is a positive number
        if (isNaN(price) || Number(price) <= 0) {
            $('#message').text('Price must be a positive number.');
            return;
        }

        // Send product data to the server using AJAX
        $.ajax({

            // Specify the server route
            url: '/upload',

            // Specify the HTTP request method
            type: 'POST',

            // Specify that we are sending JSON data
            contentType: 'application/json',

            // Convert product data into JSON format
            data: JSON.stringify({
                name: name,
                price: price,
                description: description
            }),

            // Execute when server responds successfully
            success: function (response) {

                // Display success message
                $('#message').text(response.message);

                // Clear all form fields
                $('#productForm')[0].reset();
            },

            // Execute if the request fails
            error: function () {

                // Display error message
                $('#message').text('Error uploading product.');
            }
        });

    });

});
