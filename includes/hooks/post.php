<?php

class class_hooks_post
{
  public function __construct()
  {
    add_filter('manage_posts_columns', [$this, 'posts_columns']);
    add_action('manage_posts_custom_column', [$this, 'posts_custom_column'], 10, 2);
  }

  public function posts_columns($columns)
  {
    $columns = Arr::add_position($columns, 'post_image', __('Image', 'vietis'), 1);
    return $columns;
  }

  public function posts_custom_column($column, $post_id)
  {
    switch ($column) {
      case 'post_image':
        echo '<div class="column-thumb-image">';
        echo PostHelper::get_post_image();
        echo '</div>';
        break;
    }
  }
}

new class_hooks_post();
