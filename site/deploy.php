<?php
// Run via: wp eval-file deploy.php
// Creates/updates the 12 O'Dark Hour pages from fragment files in /tmp,
// assigns the raw-HTML template, and sets the home page as the static front page.

$manifest = json_decode(file_get_contents('/tmp/manifest.json'), true);
if (!$manifest) {
    fwrite(STDERR, "Could not read manifest.json\n");
    exit(1);
}

$frontPageId = null;

foreach ($manifest as $entry) {
    $slug = $entry['slug']; // '' for home
    $title = $entry['title'];
    $fragFile = '/tmp/' . $entry['file'];
    $content = file_get_contents($fragFile);
    if ($content === false) {
        fwrite(STDERR, "Missing fragment: $fragFile\n");
        continue;
    }

    $useSlug = $slug === '' ? 'home' : $slug;

    $existing = get_page_by_path($useSlug, OBJECT, 'page');

    $postarr = [
        'post_type'    => 'page',
        'post_title'   => $title,
        'post_name'    => $useSlug,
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
        fwrite(STDERR, "Failed on $useSlug: " . $id->get_error_message() . "\n");
        continue;
    }

    update_post_meta($id, '_wp_page_template', 'odarkhour-raw.php');
    echo "OK  $useSlug  (post ID $id)\n";

    if ($slug === '') {
        $frontPageId = $id;
    }
}

if ($frontPageId) {
    update_option('show_on_front', 'page');
    update_option('page_on_front', $frontPageId);
    echo "Front page set to post ID $frontPageId\n";
}

echo "Done.\n";
