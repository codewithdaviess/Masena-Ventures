<?php
/**
 * Plugin Name: Masena Grand Ventures Reviews
 * Description: Stores moderated reviews for the Masena Grand Ventures website.
 * Version: 1.0.0
 */

defined('ABSPATH') || exit;

function masena_reviews_register_meta() {
    $fields = array(
        'activity_slug' => array('type' => 'string', 'sanitize_callback' => 'sanitize_key'),
        'reviewer_email' => array('type' => 'string', 'sanitize_callback' => 'sanitize_email'),
        'experience_date' => array('type' => 'string', 'sanitize_callback' => 'sanitize_text_field'),
        'submitted_at' => array('type' => 'string', 'sanitize_callback' => 'sanitize_text_field'),
        'rating' => array('type' => 'integer', 'sanitize_callback' => 'absint'),
    );

    foreach ($fields as $key => $args) {
        register_post_meta('mv_review', $key, array_merge($args, array(
            'single' => true,
            'show_in_rest' => true,
            'auth_callback' => function () {
                return current_user_can('edit_posts');
            },
        )));
    }
}
add_action('init', 'masena_reviews_register_meta');

function masena_reviews_register_post_type() {
    register_post_type('mv_review', array(
        'labels' => array(
            'name' => 'Reviews',
            'singular_name' => 'Review',
        ),
        'public' => false,
        'show_ui' => true,
        'show_in_rest' => false,
        'supports' => array('title', 'editor'),
        'menu_icon' => 'dashicons-star-filled',
    ));
}
add_action('init', 'masena_reviews_register_post_type');

function masena_reviews_add_meta_box() {
    add_meta_box(
        'masena_review_details',
        'Review details',
        'masena_reviews_render_meta_box',
        'mv_review',
        'normal',
        'default'
    );
}
add_action('add_meta_boxes', 'masena_reviews_add_meta_box');

function masena_reviews_render_meta_box($post) {
    wp_nonce_field('masena_reviews_save_details', 'masena_reviews_nonce');
    $fields = array(
        'author' => 'Author',
        'reviewer_email' => 'Reviewer email',
        'activity_slug' => 'Activity slug',
        'experience_date' => 'Experience date',
        'submitted_at' => 'Submitted at',
        'rating' => 'Rating (1–5)',
        'review_status' => 'Review status',
    );
    foreach ($fields as $key => $label) {
        $value = get_post_meta($post->ID, $key, true);
        echo '<p><label for="masena_' . esc_attr($key) . '"><strong>' . esc_html($label) . '</strong></label><br>';
        if ($key === 'review_status') {
            echo '<select id="masena_' . esc_attr($key) . '" name="masena_' . esc_attr($key) . '">';
            foreach (array('pending', 'approved', 'rejected') as $status) {
                echo '<option value="' . esc_attr($status) . '" ' . selected($value ?: 'pending', $status, false) . '>' . esc_html(ucfirst($status)) . '</option>';
            }
            echo '</select>';
        } else {
            echo '<input class="widefat" id="masena_' . esc_attr($key) . '" name="masena_' . esc_attr($key) . '" value="' . esc_attr($value) . '" type="text">';
        }
        echo '</p>';
    }
}

function masena_reviews_save_meta_box($post_id) {
    if (!isset($_POST['masena_reviews_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['masena_reviews_nonce'])), 'masena_reviews_save_details')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    $fields = array('author', 'reviewer_email', 'activity_slug', 'experience_date', 'submitted_at', 'rating', 'review_status');
    foreach ($fields as $key) {
        if (!isset($_POST['masena_' . $key])) {
            continue;
        }
        $value = sanitize_text_field(wp_unslash($_POST['masena_' . $key]));
        if ($key === 'rating') {
            $value = min(5, max(1, absint($value)));
        }
        if ($key === 'review_status' && !in_array($value, array('pending', 'approved', 'rejected'), true)) {
            $value = 'pending';
        }
        update_post_meta($post_id, $key, $value);
    }
}
add_action('save_post_mv_review', 'masena_reviews_save_meta_box');

function masena_reviews_import_page() {
    if (!current_user_can('edit_posts')) {
        wp_die('You do not have permission to import reviews.');
    }

    $message = '';
    if (isset($_POST['masena_import_reviews'])) {
        check_admin_referer('masena_import_reviews');
        $file = $_FILES['masena_reviews_file'] ?? null;
        $json = $file && isset($file['tmp_name']) ? file_get_contents($file['tmp_name']) : false;
        $reviews = is_string($json) ? json_decode($json, true) : null;
        $imported = 0;

        if (is_array($reviews)) {
            foreach ($reviews as $review) {
                if (!is_array($review) || empty($review['author']) || empty($review['content'])) {
                    continue;
                }
                $post_id = wp_insert_post(array(
                    'post_type' => 'mv_review',
                    'post_status' => 'publish',
                    'post_title' => sanitize_text_field($review['title'] ?? 'Review'),
                    'post_content' => sanitize_textarea_field($review['content']),
                ), true);
                if (is_wp_error($post_id)) {
                    continue;
                }
                update_post_meta($post_id, 'author', sanitize_text_field($review['author']));
                update_post_meta($post_id, 'reviewer_email', sanitize_email($review['email'] ?? ''));
                update_post_meta($post_id, 'activity_slug', sanitize_key($review['activity'] ?? 'site'));
                update_post_meta($post_id, 'experience_date', sanitize_text_field($review['experienceDate'] ?? ''));
                update_post_meta($post_id, 'submitted_at', sanitize_text_field($review['submittedAt'] ?? ''));
                update_post_meta($post_id, 'rating', min(5, max(1, absint($review['rating'] ?? 5))));
                update_post_meta($post_id, 'review_status', in_array($review['status'] ?? '', array('approved', 'pending', 'rejected'), true) ? $review['status'] : 'pending');
                $imported++;
            }
            $message = $imported . ' review(s) imported.';
        } else {
            $message = 'The uploaded file was not valid review JSON.';
        }
    }

    echo '<div class="wrap"><h1>Import Masena reviews</h1>';
    if ($message) {
        echo '<div class="notice notice-info"><p>' . esc_html($message) . '</p></div>';
    }
    echo '<p>Upload the <code>seed-reviews.json</code> file supplied with the website project. Approved records are published immediately; pending records remain private.</p>';
    echo '<form method="post" enctype="multipart/form-data">';
    wp_nonce_field('masena_import_reviews');
    echo '<input type="file" name="masena_reviews_file" accept="application/json,.json" required> ';
    echo '<button class="button button-primary" name="masena_import_reviews" value="1">Import reviews</button></form></div>';
}

function masena_reviews_add_import_page() {
    add_management_page('Import Masena reviews', 'Import reviews', 'edit_posts', 'masena-reviews-import', 'masena_reviews_import_page');
}
add_action('admin_menu', 'masena_reviews_add_import_page');

function masena_reviews_validate_payload($payload) {
    $activity = sanitize_key($payload['activity_slug'] ?? '');
    $author = sanitize_text_field($payload['author'] ?? '');
    $content = sanitize_textarea_field($payload['content'] ?? '');
    $rating = absint($payload['rating'] ?? 0);

    if (!$activity || !$author || !$content || $rating < 1 || $rating > 5) {
        return new WP_Error('invalid_review', 'Review data is incomplete.', array('status' => 400));
    }

    return array(
        'activity_slug' => $activity,
        'author' => $author,
        'content' => $content,
        'rating' => $rating,
        'reviewer_email' => sanitize_email($payload['reviewer_email'] ?? ''),
        'experience_date' => sanitize_text_field($payload['experience_date'] ?? ''),
        'submitted_at' => sanitize_text_field($payload['submitted_at'] ?? current_time('Y-m-d')),
    );
}

function masena_reviews_rest_routes() {
    register_rest_route('masena/v1', '/reviews', array(
        'methods' => WP_REST_Server::READABLE,
        'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $request) {
            $query = new WP_Query(array(
                'post_type' => 'mv_review',
                'post_status' => 'publish',
                'posts_per_page' => 100,
                'meta_query' => array(
                    array('key' => 'activity_slug', 'value' => sanitize_key($request->get_param('activity'))),
                    array('key' => 'review_status', 'value' => 'approved'),
                ),
                'orderby' => 'date',
                'order' => 'DESC',
            ));

            return array_map(function ($post) {
                return array(
                    'author' => get_post_meta($post->ID, 'author', true),
                    'rating' => (int) get_post_meta($post->ID, 'rating', true),
                    'content' => $post->post_content,
                    'status' => 'approved',
                );
            }, $query->posts);
        },
    ));

    register_rest_route('masena/v1', '/reviews', array(
        'methods' => WP_REST_Server::CREATABLE,
        'permission_callback' => function () {
            return current_user_can('edit_posts');
        },
        'callback' => function (WP_REST_Request $request) {
            $review = masena_reviews_validate_payload($request->get_json_params());
            if (is_wp_error($review)) {
                return $review;
            }

            $post_id = wp_insert_post(array(
                'post_type' => 'mv_review',
                'post_status' => 'draft',
                'post_title' => wp_trim_words($review['content'], 8, '…'),
                'post_content' => $review['content'],
            ), true);
            if (is_wp_error($post_id)) {
                return $post_id;
            }

            foreach ($review as $key => $value) {
                update_post_meta($post_id, $key, $value);
            }
            update_post_meta($post_id, 'author', $review['author']);
            update_post_meta($post_id, 'review_status', 'pending');

            return new WP_REST_Response(array('success' => true), 201);
        },
    ));
}
add_action('rest_api_init', 'masena_reviews_rest_routes');
