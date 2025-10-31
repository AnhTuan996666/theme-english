<?php
add_action('init', function(){
  if (!is_admin() && !session_id()) session_start();
}, 1);

add_action('shutdown', function () {
  if (session_id()) session_write_close();
}, 1000);

define('SECURITY_KEY', '12YToxOntzOjE6Im45EiO2k46MTt999');
define('RESOURCE_HOST', get_template_directory_uri());
define('PATH_HOST', get_template_directory());
define('NONCE', 'wp_rest');
define('ICON_STOP', '❌ ');
define('ICON_SUCCESS', '✅ ');

require PATH_HOST . '/includes/define.php';
require PATH_HOST . '/includes/functions.php';
require PATH_HOST . '/includes/helpers.php';
require PATH_HOST . '/includes/post_types.php';
require PATH_HOST . '/includes/assets.php';
require PATH_HOST . '/includes/theme_option.php';
require PATH_HOST . '/includes/customize.php';
require PATH_HOST . '/includes/api.php';
require PATH_HOST . '/includes/hooks.php';
require PATH_HOST . '/includes/shortcodes.php';
require PATH_HOST . '/includes/widgets.php';
require PATH_HOST . '/includes/termmeta.php';
require PATH_HOST . '/includes/metabox.php';