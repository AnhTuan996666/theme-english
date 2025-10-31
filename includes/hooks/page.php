<?php
class class_hooks_page
{
  public function __construct()
  {
    add_filter('manage_pages_columns', [$this, 'posts_columns']);
    add_action('manage_pages_custom_column', [$this, 'posts_custom_column'], 10, 2);
  }

  public function posts_columns($columns)
  {
    $columns = Arr::add_position($columns, 'post_image', __('Image', 'vietis'), 1);
    $columns['post_template'] = __('Template', 'vietis');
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
      case 'post_template':
        $templates = wp_get_theme()->get_page_templates();;
        $template = get_page_template_slug($post_id);
        echo '<div class="column-template">';
        echo '<span class="badge rounded-pill text-bg-secondary">';
        if (Arr::has($templates, $template)) {
          echo Arr::get($templates, $template);
        } else {
          echo __('Template Default', 'vietis');
        }
        echo '</span>';
        echo '</div>';
        break;
    }
  }
}

new class_hooks_page();
