<?php
// Run via: wp eval-file update-coming-soon.php
// Updates the existing "coming-soon" page content only. Does not touch front-page options.

$content = file_get_contents('/tmp/coming-soon.html');
if ($content === false) { fwrite(STDERR, "Missing /tmp/coming-soon.html\n"); exit(1); }

$existing = get_page_by_path('coming-soon', OBJECT, 'page');
if (!$existing) { fwrite(STDERR, "coming-soon page not found\n"); exit(1); }

$id = wp_update_post([
    'ID'           => $existing->ID,
    'post_content' => $content,
], true);

if (is_wp_error($id)) {
    fwrite(STDERR, "Failed: " . $id->get_error_message() . "\n");
    exit(1);
}

echo "OK  coming-soon  (post ID $id) updated\n";
