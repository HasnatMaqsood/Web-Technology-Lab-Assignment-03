
// Wait until the HTML document is fully loaded
$(document).ready(function () {

    // Function to display posts on the webpage
    function displayPosts(posts) {

        // Clear previously displayed posts
        $('#posts').empty();

        // Check if no posts are available
        if (posts.length === 0) {
            $('#posts').html('<p>No posts found.</p>');
            return;
        }

        // Loop through each post
        $.each(posts, function (index, post) {

            // Create HTML for each post
            $('#posts').append(`
                <div class="post">
                    <h3>${post.title}</h3>
                    <p>${post.content}</p>
                </div>
            `);

        });
    }

    // Fetch posts from the server using AJAX
    $.ajax({

        // Server route
        url: '/posts',

        // HTTP request method
        type: 'GET',

        // Execute when posts are received successfully
        success: function (posts) {

            // Display all posts
            displayPosts(posts);

        },

        // Execute if request fails
        error: function () {
            $('#posts').html('<p>Error loading posts.</p>');
        }
    });

    // Detect changes in the search input
    $('#search').on('input', function () {

        // Get search text and convert it to lowercase
        let searchText = $(this).val().toLowerCase();

        // Filter posts by title
        let filteredPosts = allPosts.filter(function (post) {
            return post.title.toLowerCase().includes(searchText);
        });

        // Display matching posts
        displayPosts(filteredPosts);

    });

});
