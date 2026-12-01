<?php
// Run via: wp eval-file deploy-coming-soon.php
// Creates/updates the "coming-soon" page and makes it the site's front page.
// The original home page (ID recorded below) is left untouched for later restore.

$content = file_get_contents('/tmp/coming-soon.html');
if ($content === false) { fwrite(STDERR, "Missing /tmp/coming-soon.html\n"); exit(1); }

$existing = get_page_by_path('coming-soon', OBJECT, 'page');

$postarr = [
    'post_type'    => 'page',
    'post_title'   => "O'Dark Hour — Coming Soon",
    'post_name'    => 'coming-soon',
    'post_status'  => 'publish',
    'post_content' => $content,
];

if ($existing) {
    $postarr['ID'] = $existing->ID;
    $id = wp_update_post($postarr, true);
} else {
    $id = wp_insert_post($postarr, true);
}

if (is_wp_error($id)) {
    fwrite(STDERR, "Failed: " . $id->get_error_message() . "\n");
    exit(1);
}

update_post_meta($id, '_wp_page_template', 'odarkhour-raw.php');

$previous_front = (int) get_option('page_on_front');
update_option('odarkhour_pre_coming_soon_front_id', $previous_front);

update_option('show_on_front', 'page');
update_option('page_on_front', $id);

echo "OK  coming-soon  (post ID $id)\n";
echo "Previous front page ID was: $previous_front (saved to option odarkhour_pre_coming_soon_front_id)\n";
echo "Front page is now set to post ID $id\n";
