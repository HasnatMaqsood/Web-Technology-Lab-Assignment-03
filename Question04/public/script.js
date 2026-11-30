
// Select the feedback form
const form = document.getElementById('feedbackForm');

// Run this code when the form is submitted
if (form) {
    form.addEventListener('submit', function(event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get the user's name
        const name = document.getElementById('name').value;

        // Display confirmation message
        document.getElementById('message').textContent =
            'Thank you, ' + name + '! Your feedback has been received.';

        // Clear the form
        form.reset();
    });
}
