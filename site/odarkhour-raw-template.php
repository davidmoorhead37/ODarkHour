<?php
/**
 * Plugin Name: O'Dark Hour Raw HTML Template
 * Description: Renders selected Pages' content as a complete, standalone HTML document (own doctype/head/body), bypassing the active theme's header/footer entirely. Used for the custom-built O'Dark Hour pages, which bring their own full nav/footer markup and CSS.
 */

add_filter('theme_page_templates', function ($templates) {
    $templates['odarkhour-raw.php'] = "O'Dark Hour — Raw HTML (no theme chrome)";
    return $templates;
});

add_filter('template_include', function ($template) {
    if (is_page() && get_page_template_slug() === 'odarkhour-raw.php') {
        $post = get_queried_object();
        if ($post) {
            header('Content-Type: text/html; charset=utf-8');
            echo "<!doctype html>\n<html lang=\"en\">\n<head>\n";
            echo "<meta charset=\"utf-8\">\n";
            echo "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n";
            echo '<title>' . esc_html(get_the_title($post)) . "</title>\n";
            echo "</head>\n<body>";
            // Raw, unfiltered passthrough — no wpautop/shortcode processing — so our
            // hand-built markup and <style> blocks render exactly as authored.
            echo $post->post_content;
            echo "</body>\n</html>\n";
            exit;
        }
    }
    return $template;
}, 99);
