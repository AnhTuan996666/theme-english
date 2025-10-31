<?php
class theme_class_assets
{
  public $_version = 'v1.1.2';
  public function __construct()
  {
    add_action('wp_print_scripts', [$this, 'load_script']);
    add_action('wp_enqueue_scripts', [$this, 'load_style']);
    add_action('login_enqueue_scripts', [$this, 'load_login_style_script']);
    add_action('admin_enqueue_scripts', [$this, 'load_admin_style_script']);
  }

  public function get_param_admin()
  {
    $params = [
      'URL_AJAX' => admin_url('admin-ajax.php'),
      'HOST' => get_site_url(),
      'SECURITY' => wp_create_nonce('SECURITY_KEY'),
      'RESOURCE_HOST' => RESOURCE_HOST,
      'TAXONOMIES' => PostHelper::get_list_options_taxonomies(),
      'POST_TYPES' => PostHelper::get_list_options_post_type(),
    ];
    return $params;
  }

  public function get_param()
  {
    $params = [
      'URL_AJAX' => admin_url('admin-ajax.php'),
      'HOST' => get_site_url(),
      'SECURITY' => wp_create_nonce('SECURITY_KEY'),
      'is_user_logged_in' => is_user_logged_in(),
      'is_single' => is_single(),
      'RESOURCE_HOST' => RESOURCE_HOST,
      'NONCE' => wp_create_nonce(NONCE),
      'html_loading' => '<div class="js-loading"><span class="wrap"><span class="icon material-symbols-outlined">restart_alt</span> ' . __('Loading...', 'vietis') . '</span></div>',
      'URL_CHATBOT' => theme_options::get_theme_option('theme_general', 'chatbot'),
    ];
    return $params;
  }

  public function load_login_style_script()
  {
    // wp_register_style('admin-login', RESOURCE_HOST . '/assets/css/admin/login.min.css', [], $this->_version);
    // wp_enqueue_style('admin-login');
  }

  public function load_admin_style_script()
  {
    wp_enqueue_media();
    // wp_enqueue_style('wp-color-picker');
    // wp_enqueue_script('wp-color-picker');
    wp_localize_script('jquery-core', 'variables', $this->get_param_admin());

    // Libs
    $this->_setStyle('FontMontserrat', 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
    $this->_setStyle('IconMaterial', 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200');
    $this->_setScript('admin-bootstrap', RESOURCE_HOST . '/assets/libs/bootstrap/js/bootstrap.min.js', ['jquery']);
    $this->_setStyle('admin-bootstrap', RESOURCE_HOST . '/assets/libs/bootstrap/css/admin-bootstrap.min.css');
    $this->_setScript('toastr', RESOURCE_HOST . '/assets/libs/toastr/toastr.min.js', ['jquery']);
    $this->_setStyle('toastr', RESOURCE_HOST . '/assets/libs/toastr/toastr.min.css');

    $this->_setScript('admin-main', RESOURCE_HOST . '/assets/js/admin/main.min.js', ['jquery']);
    $this->_setStyle('admin-admin', RESOURCE_HOST . '/assets/css/web/admin.min.css');
    $this->_setStyle('admin-main', RESOURCE_HOST . '/assets/css/admin/main.min.css');    
  }

  public function load_style()
  {
    if ($GLOBALS['pagenow'] == 'wp-login.php' || is_admin()) return false;

    $this->_setStyle('FontMontserrat', 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
    $this->_setStyle('IconMaterial', 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200');
    $this->_setStyle('IconAwesome', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css');
    $this->_setStyle('bootstrap', RESOURCE_HOST . '/assets/libs/bootstrap/css/bootstrap.min.css');
    $this->_setStyle('toastr', RESOURCE_HOST . '/assets/libs/toastr/toastr.min.css');
    $this->_setStyle('swiper', RESOURCE_HOST . '/assets/libs/swiper/swiper-bundle.min.css');
    $this->_setStyle('aos', RESOURCE_HOST . '/assets/libs/aos/aos.css');
    $this->_setStyle('select2', RESOURCE_HOST . '/assets/libs/select2/select2.min.css');
    $this->_setStyle('select2-bootstrap-5', RESOURCE_HOST . '/assets/libs/select2/select2-bootstrap-5-theme.min.css');
    $this->_setStyle('main', RESOURCE_HOST . '/assets/css/web/main.min.css');

    if (is_archive()) $this->_load_archive('style');
    if (is_single()) $this->_load_single('style');
    if (is_page()) $this->_load_page('style');
    if (is_category()) $this->_load_category('style');
    if (is_tag()) $this->_load_tag('style');
    if (is_404()) $this->_setStyle('web_404', RESOURCE_HOST . '/assets/css/web/404.min.css');
  }

  public function load_script()
  {
    if ($GLOBALS['pagenow'] == 'wp-login.php' || is_admin()) return false;
    wp_localize_script('jquery-core', 'variables', $this->get_param());

    $this->_setScript('bootstrap', RESOURCE_HOST . '/assets/libs/bootstrap/js/bootstrap.min.js', ['jquery']);
    $this->_setScript('toastr', RESOURCE_HOST . '/assets/libs/toastr/toastr.min.js', ['jquery']);
    $this->_setScript('swiper', RESOURCE_HOST . '/assets/libs/swiper/swiper-bundle.min.js', ['jquery']);
    $this->_setScript('swiper-animation', 'https://cdn.jsdelivr.net/npm/swiper-animation@2/build/swiper-animation.min.js', ['jquery']);
    $this->_setScript('chartJS', 'https://cdn.jsdelivr.net/npm/chart.js', ['jquery']);
    $this->_setScript('aos', RESOURCE_HOST . '/assets/libs/aos/aos.js', ['jquery']);
    $this->_setScript('select2', RESOURCE_HOST . '/assets/libs/select2/select2.min.js', ['jquery']);
    $this->_setScript('main', RESOURCE_HOST . '/assets/js/web/main.min.js', ['jquery']);
    $this->_setScript('header', RESOURCE_HOST . '/assets/js/web/header.min.js', ['jquery']);
    $this->_setScript('contact', RESOURCE_HOST . '/assets/js/web/contact.min.js', ['jquery']);
    $this->_setScript('multi-search', RESOURCE_HOST . '/assets/js/web/multi-search.min.js', ['jquery']);
    $this->_setScript('contact-demo', RESOURCE_HOST . '/assets/js/web/contact-demo.min.js', ['jquery']);

    
    if (is_archive()) $this->_load_archive();
    if (is_single()) $this->_load_single();
    if (is_page()) $this->_load_page();
    if (is_category()) $this->_load_category();
    if (is_tag()) $this->_load_tag();
  }

  private function _load_archive($type = 'script')
  {
    if ($type == 'style') {
      $this->_setStyle('archive', RESOURCE_HOST . '/assets/css/web/archive.min.css');
      return false;
    }

    $this->_setScript('archive', RESOURCE_HOST . '/assets/js/web/archive.min.js', ['jquery']);
  }

  private function _load_single($type = 'script')
  {
    if ($type == 'style') {
      $this->_setStyle('single', RESOURCE_HOST . '/assets/css/web/single.min.css');

    if (is_singular('works')) {
      $this->_setStyle('single-works', RESOURCE_HOST . '/assets/css/web/single-works.min.css');
    }

      return false;
    }
    $this->_setScript('single', RESOURCE_HOST . '/assets/js/web/single.min.js', ['jquery']);
  }

  private function _load_page($type = 'script')
  {
    if ($type == 'style') {
      $this->_setStyle('page', RESOURCE_HOST . '/assets/css/web/page.min.css');
      return false;
    }

    $this->_setScript('page', RESOURCE_HOST . '/assets/js/web/page.min.js', ['jquery']);

    if (is_page_template('templates/template-case-study.php')) {
      wp_register_style('template-case-study', RESOURCE_HOST . '/assets/css/web/casestudy.min.css', [], '2.3');
      wp_enqueue_style('template-case-study');
    }
  }

  private function _load_category($type = 'script')
  {
    if ($type == 'style') {
      $this->_setStyle('category', RESOURCE_HOST . '/assets/css/web/category.min.css');
      return false;
    }

    wp_register_script('category', RESOURCE_HOST . '/assets/js/web/category.min.js', ['jquery'], $this->_version);
    wp_enqueue_script('category');
  }

  private function _load_tag($type = 'script')
  {
    if ($type == 'style') {
      $this->_setStyle('tag', RESOURCE_HOST . '/assets/css/web/tag.min.css');
      return false;
    }

    $this->_setScript('tag', RESOURCE_HOST . '/assets/js/web/tag.min.js', ['jquery']);
  }

  private function _setStyle($handle, $src, $deps = [], $ver = false, $media = 'all') {
    $ver = $ver !== false ? $ver : $this->_version;
    wp_register_style($handle, $src, $deps, $ver, $media);
    wp_enqueue_style($handle);
  }

  private function _setScript($handle, $src, $deps = ['jquery'], $ver = false, $args = []) {
    $ver = $ver !== false ? $ver : $this->_version;
    wp_register_script($handle, $src, ['jquery'], $ver, $args);
    wp_enqueue_script($handle);
  }
}

new theme_class_assets();
