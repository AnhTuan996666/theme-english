<?php

if (!function_exists('pr')) {
  /**
   * function PR debug
   * @param any $value
   */
  function pr($value)
  {
    echo "<pre style='margin-left: 300px;'>";
    if (is_bool($value)) {
      var_dump($value);
    } else {
      print_r($value);
    }
    echo "</pre>";
  }
}

if (!function_exists('value')) {
  /**
   * Return the default value of the given value.
   *
   * @param  mixed  $value
   * @param  mixed  ...$args
   * @return mixed
   */
  function value($value, ...$args)
  {
    return $value instanceof Closure ? $value(...$args) : $value;
  }
}

if (!function_exists('format_number_humanize')) {
  function format_number_humanize($number)
  {
    $abbrevs = array(12 => "T", 9 => "B", 6 => "M", 3 => "K", 0 => "");
    foreach ($abbrevs as $exponent => $abbrev) {
      if ($number >= pow(10, $exponent)) {
        $display_num = $number / pow(10, $exponent);
        $decimals = ($exponent >= 3 && round($display_num) < 100) ? 1 : 0;
        return number_format($display_num, $decimals) . $abbrev;
      }
    }
    return $number;
  }
}

// Chỉ chặn các API endpoints cần xác thực
if (!function_exists('disable_rest_api_for_guests')) {
  function disable_rest_api_for_guests($access) {
    // Nếu đã có lỗi xác thực, giữ nguyên.
    if (!empty($access)) {
        return $access;
    }

    // Nếu người dùng đã đăng nhập, cho phép truy cập tất cả endpoints
    if (is_user_logged_in()) {
        return $access;
    }

    // Lấy current route
    if (empty($GLOBALS['wp']->query_vars['rest_route'])) {
        return $access;
    }
    $current_route = $GLOBALS['wp']->query_vars['rest_route'];

    // Danh sách các routes cần bảo vệ
    $protected_routes = array(
        '/wp/v2/users',
        '/wp/v2/users/',
        '/wp/v2/settings',
        // Thêm các routes khác cần bảo vệ vào đây
    );

    // Kiểm tra xem route hiện tại có cần bảo vệ không
    $is_protected = array_reduce(
        $protected_routes,
        function ($carry, $route) use ($current_route) {
            return $carry || (strpos($current_route, $route) === 0);
        },
        false
    );

    if ($is_protected) {
        return new WP_Error(
            'rest_forbidden',
            __('API này yêu cầu xác thực người dùng.', 'vietis'),
            array('status' => 401)
        );
    }

    // Cho phép truy cập các routes công khai
    return $access;
  }

  add_filter('rest_authentication_errors', 'disable_rest_api_for_guests');
}

if (!function_exists('is_custom_tag_page')) {
  function is_custom_taxonomy_page($post_type, $taxonomy) {
    global $wp_query;

    // Kiểm tra xem chúng ta có taxonomy là 'category-technology' hay không
    if ( isset( $wp_query->query_vars['taxonomy'] ) && ( $wp_query->query_vars['taxonomy'] === $taxonomy) ) {

      if ( isset( $wp_query->query_vars['post_type'] ) && $wp_query->query_vars['post_type'] === $post_type ) {
        return true;
      }
    }

    return false;
  }
}

// Active menu blogs, technologies
if (!function_exists('custom_news_tech_menu_item_active')) {
  function custom_news_tech_menu_item_active($items) {
    // Hàm helper để tìm và đánh dấu item menu
    $set_active_menu_item = function( $items, $url_contains ) {
      foreach ($items as $item) {
          if (strpos($item->url, $url_contains) !== false) {
              $item->classes[] = 'current-menu-item';
              $item->classes[] = 'current_page_item';
              break;
          }
      }
      return $items;
    };

      //News - Category - Tag
    if(is_category() || is_tag()){
      $items = $set_active_menu_item( $items, 'blogs' );
    }

    //Technologies - Category - Tag
    if(is_custom_taxonomy_page('technologies', 'tag-technology') || is_custom_taxonomy_page('technologies', 'category-technology')){
      $items = $set_active_menu_item( $items, 'technologies' );
    }

    if ( is_singular( array( 'post', 'technologies' ) ) ) {
      //News
      if ( is_singular( 'post' ) ) {
        $items = $set_active_menu_item( $items, 'blogs' );
      }

      //Technologies
      if ( is_singular( 'technologies' ) ) {
        $items = $set_active_menu_item( $items, 'technologies' );
      }
    }

    return $items;
  }
  add_filter( 'wp_nav_menu_objects', 'custom_news_tech_menu_item_active', 10, 2);
}

// Add CRLF protection to login form
function add_crlf_protection_to_login_form() {
    if (in_array($GLOBALS['pagenow'], array('wp-login.php'))) {
        echo '<input type="hidden" name="crlf_protection" value="' . wp_create_nonce('crlf_protection') . '">';
    }
}
add_action('login_form', 'add_crlf_protection_to_login_form');

// Verify CRLF protection during login
function verify_crlf_protection_on_login($user, $password) {
    // Only verify on login page
    if (!in_array($GLOBALS['pagenow'], array('wp-login.php'))) {
        return $user;
    }
    
    if (!isset($_POST['crlf_protection']) || !wp_verify_nonce($_POST['crlf_protection'], 'crlf_protection')) {
        return new WP_Error('crlf_error', __('Invalid form submission.'));
    }
    return $user;
}
add_filter('authenticate', 'verify_crlf_protection_on_login', 20, 2);

// Add CRLF protection to lost password form
function add_crlf_protection_to_lostpassword_form() {
    if (isset($_GET['action']) && $_GET['action'] === 'lostpassword') {
        echo '<input type="hidden" name="crlf_protection" value="' . wp_create_nonce('crlf_protection') . '">';
    }
}
add_action('lostpassword_form', 'add_crlf_protection_to_lostpassword_form');

// Verify CRLF protection during password reset
function verify_crlf_protection_on_lostpassword() {
    // Only verify on lost password page
    if (!isset($_GET['action']) || $_GET['action'] !== 'lostpassword') {
        return;
    }
    
    if (!isset($_POST['crlf_protection']) || !wp_verify_nonce($_POST['crlf_protection'], 'crlf_protection')) {
        wp_die(__('Invalid form submission.'));
    }
}
add_action('allow_password_reset', 'verify_crlf_protection_on_lostpassword');

// Block login requests from unauthorized referrers
function block_invalid_login_requests() {
  if ($_SERVER['REQUEST_METHOD'] === 'POST' && strpos($_SERVER['HTTP_REFERER'], get_site_url()) === false) {
      wp_die(__('Unauthorized request.'));
  }
}
add_action('login_init', 'block_invalid_login_requests');
