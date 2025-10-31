<?php

class CommonHelper
{
  public static function no_data($args = [])
  {
    $class = Arr::get($args, 'class');
    $class = $class ? $class : 'message-no-content';

    $message = Arr::get($args, 'message');
    $message = $message ? $message : __('No data displayed', 'vietis');
    return '<div class="' . $class . '">' . $message . '</div>';
  }

  /**
   * Get the default image
   */
  public static function nav_menu($theme_location, $class_wrap = '')
  {
    wp_nav_menu(array(
      'theme_location' => $theme_location,
      'menu' => '',
      'container' => false,
      'container_class' => $theme_location . '-container',
      'container_id' => '',
      'menu_class' => 'menu',
      'menu_id' => '',
      'echo' => true,
      'fallback_cb' => 'wp_page_menu',
      'before' => '',
      'after' => '',
      'link_before' => '',
      'link_after' => '',
      'items_wrap' => '<ul class="' . implode(' ', ['clearfix', $class_wrap]) . '">%3$s</ul>',
      'depth' => 0,
      'walker' => '',
    ));
  }

  public static function paginate($custom_query = null, $paged = null, $isEcho = true)
  {
    global $wp_query;
    $query = $wp_query;
    if ($custom_query) $query = $custom_query;

    $pages = paginate_links(array(
      'base'         => str_replace(999999999, '%#%', esc_url(get_pagenum_link(999999999))),
      'total'        => $query->max_num_pages,
      'current'      => max(1, get_query_var('paged')),
      'format'       => '?paged=%#%',
      'show_all'     => false,
      'type'         => 'array',
      'end_size'     => 1,
      'mid_size'     => 1,
      'prev_next'    => true,
      'prev_text'    => 'Prev',
      'next_text'    => 'Next',
      'add_args'     => false,
      'add_fragment' => '',
    ));

    $html = '';
    if (isset($pages) && !empty($pages)) {
      $html .= '<ul class="list">';
      foreach ($pages as $key => $page) {
        $html .= '<li>' . $page . '</li>';
      }
      $html .= '</ul>';
      if ($isEcho) {
        echo $html;
      } else {
        return $html;
      }
    }
  }

  public static function breadcrumb($args = ['class' => '', 'breadcrumb' => [], 'taxonomy' => 'category'])
  {
    $class = Arr::get($args, 'class', '');
    $breadcrumb = Arr::get($args, 'breadcrumb', []);
    $taxonomy = Arr::get($args, 'taxonomy', 'category');

    $urlHome = home_url();
    $breadcrumbList = [];
    $breadcrumbList[] = [
      'link' => $urlHome,
      'name' => '<i class="fa-solid fa-house"></i> ' . __('Home', 'vietis'),
    ];

    if ($breadcrumb && is_array($breadcrumb)) {
      $breadcrumbList = array_merge($breadcrumbList, $breadcrumb);
    }

    if (is_page()) {
      $breadcrumbList = array_merge($breadcrumbList, CommonHelper::get_list_page_breadcrumb());
    }

    if (is_tax() || is_tag() || is_category()) {
      $breadcrumbList = array_merge($breadcrumbList, CommonHelper::get_list_term_breadcrumb(get_queried_object()));
    }

    if (is_post_type_archive()) {
      $post_types = get_queried_object();
      $link = get_post_type_archive_link($post_types->name ?? null);
      $name = $post_types->label ?? null;
      if ($link && $name) $breadcrumbList[] = [ 'link' => $link, 'name' => $name ];
    }

    if (is_single()) {
      global $post;
      $notPostType = ['post', 'page', '', POST_TYPE_TECHNOLOGY];
      $postType = get_post_type();
      if (!in_array($postType, $notPostType)) {
        $post_types = get_post_type_object($postType);
        $link = get_post_type_archive_link($post_types->name ?? null);
        $name = $post_types->label ?? null;
        if ($link && $name) $breadcrumbList[] = [ 'link' => $link, 'name' => $name ];
      }

      $category = PostHelper::get_category_primary($post, $taxonomy, 1, true);
      $breadcrumbList = array_merge($breadcrumbList, $category);
      
      // $link = get_term_link(get_permalink());
      // $breadcrumbList[] = [
      //   'class' => 'title-single',
      //   'link' => get_permalink(),
      //   'name' => get_the_title(),
      // ];
    }

    if (is_search()) {
      $link = $urlHome . '/?s=' . Arr::get($_GET, 's');
      $breadcrumbList[] = [
          'link' => $link,
          'name' => Arr::get($_GET, 's'),
      ];
    }

    $html = '';
    $html .= '<div class="block-breadcrumb js-animation ' . $class . '">';
    $html .= '<ul class="list clearfix">';
    if ($breadcrumbList) {
      foreach ($breadcrumbList as $key => $value) {
        $class = Arr::get($value, 'class', '');
        $link = Arr::get($value, 'link', '');
        $name = Arr::get($value, 'name', '');
        $html .= '<li class="' . $class . ' text-break"><span class="icon material-symbols-outlined">trending_flat</span> <a href="' . $link . '">' . $name . '</a></li>';
      }
    }
    $html .= '</ul>';
    $html .= '</div>';
    return $html;
  }

  public static function get_list_term_breadcrumb($term = null){
    if ($term === null) {
      $term = get_queried_object();
    } else {
      $term = is_object($term) ? $term : get_term((int)$term);
    }

    if (!$term) return [];

    $breadcrumb = [];

    while ($term) {
      $link = get_term_link($term);
      $name = $term->name ?? null;
      if ($link && $name) $breadcrumb[] = [ 'link' => $link, 'name' => $name ];
      $term = isset($term->parent) ? get_term($term->parent) : null;
    }

    $breadcrumb = array_reverse($breadcrumb);
    wp_reset_postdata();
    return $breadcrumb;
  }

  public static function get_list_page_breadcrumb($post = null){
    if ($post === null) {
      global $post;
    } else {
      $post = is_object($post) ? $post : get_post((int)$post);
    }

    if (!$post) return [];

    $breadcrumb = [];

    while ($post) {
      $link = get_permalink($post);
      $name = get_the_title($post);
      if ($link && $name) $breadcrumb[] = [ 'link' => $link, 'name' => $name ];
      $post = get_post_parent($post);
    }

    $breadcrumb = array_reverse($breadcrumb);
    wp_reset_postdata();
    return $breadcrumb;
  }

  public static function schema_type()
  {
    $schema = 'https://schema.org/';
    if (is_single()) $type = "Article";
    elseif (is_author()) $type = 'ProfilePage';
    elseif (is_search())  $type = 'SearchResultsPage';
    else $type = 'WebPage';
    return 'itemscope itemtype="' . esc_url($schema) . esc_attr($type) . '"';
  }

  public static function get_image_default($class = '', $isLink = false)
  {
    $img = RESOURCE_HOST . '/assets/img/web/image-default.png';
    if ($isLink) return $img;
    return '<img src="' . $img . '" alt="image-default" class="image-default ' . $class . '">';
  }

  public static function flash_message($message, $status = 'error')
  {
    add_action('admin_notices', function () use ($status, $message) {
      echo '<div class="notice notice-' . ($status ? $status : 'error') . ' is-dismissible">';
      echo '<p>' . $message . '</p>';
      echo '</div>';
    });
  }

  public static function get_mail_receives()
  {
    $mails = theme_options::get_theme_option('theme_general', 'receive_mail');

    if (!$mails) {
      throw new Exception(ICON_STOP . __('Your administrator hasn\'t set up email yet. Contact your administrator.', 'vietis'));
    }

    $mails = explode(',', $mails);
    $list_mails = [];
    if ($mails) {
      foreach ($mails as $mail) {
        $list = explode("\n", $mail);
        $list_mails = array_merge($list_mails, $list);
      }
      $list_mails = array_map('trim', $list_mails);
    }

    if ($list_mails) {
      foreach ($list_mails as $key => $mail) {
        if (!$mail || !is_email($mail)) {
          unset($list_mails[$key]);
        }
      }
    }

    if (!$list_mails) {
      throw new Exception(ICON_STOP . __('Your administrator hasn\'t set up email yet. Contact your administrator.', 'vietis'));
    }

    return $list_mails;
  }
}
