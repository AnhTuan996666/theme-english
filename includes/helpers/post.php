<?php

class PostHelper
{
  /**
   * Get the default image
   */
  public static function get_post_image($isLink = false, $size = 'post-thumbnail', $post = null)
  {
    if ($post === null) global $post;
    if (!has_post_thumbnail($post)) return CommonHelper::get_image_default('', $isLink);
    if ($isLink) return get_the_post_thumbnail_url($post, $size);
    return get_the_post_thumbnail($post, $size, ['class' => 'lazyload']);
  }

  /**
   * Get term image
   */
  public static function get_term_image($isLink = false, $key = '_meta_image_id', $term = null){
    if ($term == null) $term = get_queried_object(); 
    if (isset($term->term_id) && $term->term_id) {
      $image_id = get_term_meta($term->term_id, $key, true);
      $image_url = wp_get_attachment_url($image_id);
      if ($image_url) {
        if ($isLink) return $image_url;
        return '<img src="' . esc_attr($image_url) . '" alt="' . esc_attr($term->name) . '" />';
      }
    }
    return CommonHelper::get_image_default('', $isLink);
  }

  /**
   * Get the share link
   */
  public static function get_share_link($socail = '', $url = '') {
    global $post;
    if (!$url) {
      $url = get_permalink($post);
    }

    $url_full = '';
    switch ($socail) {
      case 'facebook':
        $url_full = 'https://www.facebook.com/sharer/sharer.php?u=' . esc_url($url);
        break;
      case 'twitter':
        $url_full = 'https://twitter.com/intent/tweet?url=' . esc_url($url) . '&text=' . strip_tags(get_the_title($post));
        break;
      case 'pinterest':
        $url_full = 'https://www.pinterest.com/pin/create/button/?url=' . esc_url($url) . '&media=' . esc_url(PostHelper::get_post_image(true, 'full', $post)) . '&description=' . strip_tags(get_the_title($post));
        break;
      case 'linkedin':
        $url_full = 'https://www.linkedin.com/sharing/share-offsite/?url=' . esc_url($url);
        break;
      case 'reddit':
        $url_full = 'https://www.reddit.com/submit?url=' . esc_url($url) . '&title=' . strip_tags(get_the_title($post));
        break;
      case 'whatsapp':
        $url_full = 'https://api.whatsapp.com/send?text=' . strip_tags(get_the_title($post)) . ' ' . esc_url($url);
        break;
      case 'telegram':
        $url_full = 'https://t.me/share/url?url=' . esc_url($url) . '&text=' . strip_tags(get_the_title($post));
        break;
    }
    return $url_full;
  }

  /**
   * Share link
   */
  public static function share_link($exclude = []) {
    $include = [
      'facebook' => '<i class="fab fa-facebook-f"></i>',
      'twitter' => '<i class="fab fa-twitter"></i>',
      'pinterest' => '<i class="fab fa-pinterest"></i>',
      'linkedin' => '<i class="fab fa-linkedin"></i>',
      'reddit' => '<i class="fa-brands fa-reddit-alien"></i>',
      'whatsapp' => '<i class="fa-brands fa-whatsapp"></i>',
      'telegram' => '<i class="fa-brands fa-telegram"></i>',
    ];
    $html = '<div class="wrapper-item">';
    foreach ($include as $key => $value) {
      if (in_array($key, $exclude)) continue;
      $url = self::get_share_link($key);
      if (!$url) continue;
      $html .= '<div class="item ' . esc_attr($key) . '"><a target="_blank" href="' . $url . '">' . $value . '</a></div>';
    }
    $html .= '</div>';
    return $html;
  }

  /**
   * get list categories
   */
  public static function get_cagegories($post = null, $option = []) {
    if ($post === null) global $post;
    if (!$post) return '';

    $taxonomy = Arr::get($option, 'taxonomy', null);
    $orderby = Arr::get($option, 'orderby', null);
    $order = Arr::get($option, 'order', null);
    $show_count = Arr::get($option, 'show_count', null);
    $show_empty = Arr::get($option, 'show_empty', null);
    $show_only_top_level = Arr::get($option, 'show_only_top_level', null);

    $args = [];

    if (!$taxonomy) {
      $taxonomy = [
        POST_TYPE_TECHNOLOGY => TAXONOMY_CATEGORY_TECHNOLOGY,
        POST_TYPE_POST => TAXONOMY_CATEGORY,
      ];
      $args['taxonomy'] = Arr::get($taxonomy, $post->post_type, TAXONOMY_CATEGORY);
    } else {
      $args['taxonomy'] = Arr::get($option, 'taxonomy');
    }

    if ($orderby) $args['orderby'] = $orderby;
    if ($order) $args['order'] = $order;
    if ($show_only_top_level) $args['parent'] = 0;
    $args['hide_empty'] = !$show_empty;

    $categories = get_categories($args);

    if (!$categories) return '';

    $html = '';
    $html .= '<div class="wrapper-item">';
    foreach ($categories as $category) {
      $html .= '<div class="item">';
        $html .= '<a href="' . esc_url(get_category_link($category->term_id)) . '">';
          $html .= esc_html($category->name);
          if ($show_count) {
            $html .= '<span class="fs-note">('.esc_html($category->category_count).')</span>';
          }
        $html .= '</a>';
      $html .= '</div>';
    }
    $html .= '</div>';
    
    return $html;
  }

  /**
   * get tags
   */
  public static function get_tags($post = null, $option = []) {
    if ($post === null) global $post;
    if (!$post) return '';

    $show_count = Arr::get($option, 'show_count', null);

    $tags = get_the_tags($post);
    if (!$tags) return '';

    $html = '';
    $html .= '<div class="wrapper-item">';
    foreach ($tags as $tag) {
      $html .= '<div class="item">';
        $html .= '<a href="' . esc_url(get_category_link($tag->term_id)) . '">';
          $html .= esc_html($tag->name);
          if ($show_count) {
            $html .= '<span class="fs-note"> ('.esc_html($tag->count).')</span>';
          }
        $html .= '</a>';
      $html .= '</div>';
    }
    $html .= '</div>';

    return $html;
  }

  public static function get_category_primary($post = null, $taxonomy = null, $max = null, $isArray = false)
  {
    if (!$post) global $post;
    if (!$post) return;
    if ($taxonomy === null) $taxonomy = 'category';
    
    $link = '';
    $name = '';

    $items = [];

    if (function_exists('yoast_get_primary_term_id')) {
      $categoryId = yoast_get_primary_term_id($taxonomy, $post);
      if ($categoryId) {
        $category = get_term($categoryId);
        $link = get_term_link($category);
        $name = $category->name;
        if ($name) $items[] = [ 'link' => $link, 'name' => $name ];
      }
    }
    
    if (!$items) {
      $categories = get_the_terms($post, $taxonomy);
      if ($categories) {
        foreach ($categories as $category) {
          $link = get_term_link($category);
          $name = $category->name;
          if (!$name) continue;
          if ($name) $items[] = [ 'link' => $link, 'name' => $name ];
        }
      }
    }

    $html = '';
    $return = [];
    $max = (int)$max;
    if ($items) {
      $i = 1;
      foreach ($items as $key => $item) {
        if ($isArray) {
          $return[] = $item;
        } else {
          $html .= '<a href="' . esc_attr(Arr::get($item, 'link')) . '">' . Arr::get($item, 'name') . '</a>';
        }
        $i++;
        if ($max > 0 && $i > $max) break;
      }
    }

    return $isArray ? $return : $html;
  }

  public static function get_list_term_ids($post = null, $taxonomy = 'category') {
    if ($post === null) global $post;
    $terms = get_the_terms($post, $taxonomy);
    if (!$terms) return false;
    return Arr::pluck($terms, 'term_id');
  }

  public static function get_count_session($name = 'session_view_post_id')
  {
      if (!$name) return [];
      return isset($_SESSION[$name]) ? (array)$_SESSION[$name] : [];
  }

  public static function set_count_session($post_id, $name = 'session_view_post_id')
  {
    global $_SESSION;
    if (!$post_id || !$name) return [];
    if (!isset($_SESSION[$name])) $_SESSION[$name] = [];
    $post_ids = PostHelper::get_count_session();
    if (!in_array($post_id, $post_ids)) {
        $_SESSION[$name][] = $post_id;
        return $_SESSION[$name];
    }
    return [];
  }

  public static function get_single_count($post_id = null, $key = null)
  {
      if (!$post_id) {
          global $post;
          $post_id = $post->ID;
      }

      if (!$post_id) return 0;
      if ($key === null) $key = KEY_COUNT_VIEW;

      $count = (int)get_post_meta($post_id, $key, true);
      $count = format_number_humanize($count);
      return $count;
  }

  public static function set_single_count($post_id = null, $key = null)
  {
    if ($post_id === null) {
      global $post;
      $post_id = isset($post->ID) ? $post->ID : false;
    }

    if (!$post_id) return false;
    if ($key === null) $key = KEY_COUNT_VIEW;

    $post_ids = PostHelper::get_count_session();
    if (in_array($post_id, $post_ids)) return false;

    PostHelper::set_count_session($post_id);

    $count = (int) get_post_meta($post_id, $key, true);
    $count++;
    update_post_meta($post_id, $key, $count);
  }

  public static function get_list_options_taxonomies($args = []) {
    if (!isset($args['hierarchical'])) $args['hierarchical'] = true;

    $taxonomies = get_taxonomies($args, 'object');
    if (!$taxonomies) return [];

    $returm = [];
    foreach ($taxonomies as $key => $taxonomy) {
      $returm[] = [
        'label' => !empty($taxonomy->label) ? $taxonomy->label : '',
        'value' => $key,
      ];
    }

    return $returm;
  }

  public static function get_list_options_post_type($args = []) {
    if (!isset($args['hierarchical'])) $args['hierarchical'] = false;
    if (!isset($args['public'])) $args['public'] = true;

    $post_types = get_post_types($args, 'object');
    if (!$post_types) return [];

    unset($post_types['attachment']);

    $returm = [];
    foreach ($post_types as $key => $post_type) {
      $returm[] = [
        'label' => !empty($post_type->label) ? $post_type->label : '',
        'value' => $key,
      ];
    }

    return $returm;
  }
}