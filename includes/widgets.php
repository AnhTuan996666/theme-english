<?php

$registerWidget = [];

require PATH_HOST . '/includes/widgets/widget-categories.php';
require PATH_HOST . '/includes/widgets/widget-tags.php';
require PATH_HOST . '/includes/widgets/widget-sharing.php';
require PATH_HOST . '/includes/widgets/widget-post-feature.php';

add_action('init', function () {
  if (!function_exists('register_block_type')) return;
  global $registerWidget;
  if (!$registerWidget) return;
  foreach ($registerWidget as $key => $register) {
    $blockType = Arr::get($register, 'block_type', '');
    $callback = Arr::get($register, 'callback', '');
    if (!$blockType || !$callback) continue;
    register_block_type($blockType, [ 'render_callback' => $callback ]);
  }
});