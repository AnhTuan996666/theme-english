<?php

class class_hooks_common
{
  public function __construct()
  {
    add_filter('document_title_separator', [$this, 'document_title_separator']);
    add_filter('the_title', [$this, 'the_title']);
    add_filter('nav_menu_link_attributes', [$this, 'nav_menu_link_attributes'], 10);
    add_filter('big_image_size_threshold', '__return_false');
    add_filter('intermediate_image_sizes_advanced', [$this, 'intermediate_image_sizes_advanced']);
    add_action('widgets_init', [$this, 'widgets_init']);
    add_action('after_setup_theme', [$this, 'after_setup_theme']);
    add_action('init', [$this, 'register_block_type']);
    add_filter('block_categories_all', [$this, 'block_categories_all'], 10, 2);
    add_action('admin_head', [$this, 'head_style_color']);
    add_action('init', [$this, 'add_rewrite_rule']);
    add_action('pre_get_posts', [$this, 'pre_get_posts']);
    add_filter('posts_search', [$this, 'search_only_post_title'], 10, 2);
  }

  public function head_style_color() {
    get_template_part('templates/elements/style', 'head');
  }

  public function document_title_separator()
  {
    $sep = esc_html('|');
    return $sep;
  }

  public function the_title($title)
  {
    if ($title == '') {
      return esc_html('...');
    } else {
      return wp_kses_post($title);
    }
  }

  public function nav_menu_link_attributes($attrs)
  {
    $attrs['itemprop'] = 'url';
    return $attrs;
  }

  public function intermediate_image_sizes_advanced($sizes)
  {
    unset($sizes['medium_large']);
    unset($sizes['1536x1536']);
    unset($sizes['2048x2048']);
    return $sizes;
  }

  public function widgets_init()
  {
    register_sidebar([
      'name' => esc_html__('Widget Single Left', 'vietis'),
      'id' => 'widget-single-left',
      'before_widget' => '<div id="%1$s" class="widget-container %2$s">',
      'after_widget' => '</div>',
      'before_title' => '<h3 class="widget-title">',
      'after_title' => '</h3>',
    ]);

    register_sidebar([
      'name' => esc_html__('Widget Single Right', 'vietis'),
      'id' => 'widget-single-right',
      'before_widget' => '<div id="%1$s" class="widget-container %2$s">',
      'after_widget' => '</div>',
      'before_title' => '<h3 class="widget-title">',
      'after_title' => '</h3>',
    ]);

    register_sidebar([
      'name' => esc_html__('Widget Contact Button Works Common', 'vietis'),
      'id' => 'widget-contact-button-works-common',
      'before_widget' => '<div id="%1$s" class="widget-container %2$s">',
      'after_widget' => '</div>',
      'before_title' => '<h3 class="widget-title">',
      'after_title' => '</h3>',
    ]);
  }

  public function after_setup_theme()
  {
    if (!is_admin()) show_admin_bar(false);
    load_theme_textdomain('vietis', get_template_directory() . '/languages');
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('responsive-embeds');
    add_theme_support('automatic-feed-links');
    add_theme_support('html5', array('search-form', 'navigation-widgets'));
    add_theme_support('woocommerce');
    global $content_width;
    if (!isset($content_width)) {
      $content_width = 1920;
    }

    register_nav_menus([
      'main-menu' => __('Main Menu', 'vietis'),
      'main-menu-contact' => __('Main Menu Contact', 'vietis'),
      'footer-menu-product' => __('Footer Menu Product', 'vietis'),
      'footer-menu-solutions' => __('Footer Menu Solutions', 'vietis'),
      'footer-menu-about-us' => __('Footer Menu About US', 'vietis'),
      'footer-menu-social' => __('Footer Menu Social', 'vietis'),
      'footer-menu-policy' => __('Footer Menu Chính sách', 'vietis'),
    ]);
  }

  public function register_block_type()
  {
    register_block_type(PATH_HOST . '/assets/build');
  }

  public function block_categories_all($categories, $post)
  {
    array_unshift($categories, array(
      'slug'  => 'vietis-widget',
      'title' => 'WIDGET'
    ));

    array_unshift($categories, array(
      'slug'  => 'vietis-block',
      'title' => 'VIETIS'
    ));
    return $categories;
  }

  public function add_rewrite_rule() {
    add_rewrite_rule('^works/([^/]*)/?$', 'index.php?works=$matches[1]', 'top');
  }

  public function pre_get_posts($query) {
    if (is_admin() || !$query->is_main_query() ) return false;

    $isTagCategoryDefault = $query->is_tag() || $query->is_category();
    $isTagCategoryTechnology = $query->is_tax(TAXONOMY_CATEGORY_TECHNOLOGY) || $query->is_tax(TAXONOMY_TAG_TECHNOLOGY);
    $isTagCategoryCasestudy = $query->is_tax(TAXONOMY_TAG_CASE_STUDY) || $query->is_tax(TAXONOMY_CATEGORY_CASE_STUDY);

    if ($isTagCategoryDefault || $isTagCategoryTechnology || $isTagCategoryCasestudy) {
      $keyword = Arr::get($_GET, 'keyword');
      if ($keyword) $query->set('s', $keyword); 
    }

    if ($isTagCategoryTechnology) {
      $query->set('post_type', POST_TYPE_TECHNOLOGY);
    }

    if ($isTagCategoryCasestudy) {
      $query->set('post_type', POST_TYPE_CASE_STUDY);
    }
  }

  public function search_only_post_title($search, $wp_query) {
    global $wpdb;
    if (!empty($wp_query->query_vars['s'])) {
        $search_term = $wp_query->query_vars['s'];
        $like = '%' . $wpdb->esc_like($search_term) . '%';
        $search = $wpdb->prepare(" AND ({$wpdb->posts}.post_title LIKE %s)", $like);
    }
    return $search;
  }
}

new class_hooks_common();
