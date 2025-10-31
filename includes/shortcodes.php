<?php

$registerBlock = [];

require PATH_HOST . '/includes/shortcodes/block-banner.php';
require PATH_HOST . '/includes/shortcodes/block-banner-atr.php';
require PATH_HOST . '/includes/shortcodes/block-banner-default.php';
require PATH_HOST . '/includes/shortcodes/block-certificate.php';
require PATH_HOST . '/includes/shortcodes/block-contact.php';
require PATH_HOST . '/includes/shortcodes/block-case-study.php';
require PATH_HOST . '/includes/shortcodes/block-solution.php';
require PATH_HOST . '/includes/shortcodes/block-result.php';
require PATH_HOST . '/includes/shortcodes/block-insight.php';
require PATH_HOST . '/includes/shortcodes/block-clients.php';
require PATH_HOST . '/includes/shortcodes/block-product.php';
require PATH_HOST . '/includes/shortcodes/block-banner-service.php';
require PATH_HOST . '/includes/shortcodes/block-information.php';
require PATH_HOST . '/includes/shortcodes/block-industrie.php';
require PATH_HOST . '/includes/shortcodes/block-solution-approach.php';
require PATH_HOST . '/includes/shortcodes/block-solution-different.php';
require PATH_HOST . '/includes/shortcodes/block-solution-hero.php';
require PATH_HOST . '/includes/shortcodes/block-contact-button.php';
require PATH_HOST . '/includes/shortcodes/block-about-banner.php';
require PATH_HOST . '/includes/shortcodes/block-guarantee.php';
require PATH_HOST . '/includes/shortcodes/block-leadership.php';
require PATH_HOST . '/includes/shortcodes/block-thefox.php';
require PATH_HOST . '/includes/shortcodes/block-about-certificate.php';
require PATH_HOST . '/includes/shortcodes/block-casestudy-solution.php';
require PATH_HOST . '/includes/shortcodes/block-business-impact.php';
require PATH_HOST . '/includes/shortcodes/block-visual-showcaset.php';
require PATH_HOST . '/includes/shortcodes/block-solution-problem-solver.php';
require PATH_HOST . '/includes/shortcodes/block-solution-focus-area.php';
require PATH_HOST . '/includes/shortcodes/block-solution-process.php';
require PATH_HOST . '/includes/shortcodes/block-solution-use-case.php';
require PATH_HOST . '/includes/shortcodes/block-solution-labo-banner.php';
require PATH_HOST . '/includes/shortcodes/block-product-introduce.php';
require PATH_HOST . '/includes/shortcodes/block-product-for.php';
require PATH_HOST . '/includes/shortcodes/block-product-teams.php';
require PATH_HOST . '/includes/shortcodes/block-product-difference.php';
require PATH_HOST . '/includes/shortcodes/block-solution-implementation.php';
require PATH_HOST . '/includes/shortcodes/block-solution-public-ai.php';
require PATH_HOST . '/includes/shortcodes/block-solution-private-ai.php';
require PATH_HOST . '/includes/shortcodes/block-comparison.php';
require PATH_HOST . '/includes/shortcodes/block-use-case-industry.php';
require PATH_HOST . '/includes/shortcodes/block-chart.php';
require PATH_HOST . '/includes/shortcodes/block-kaiva-power.php';
require PATH_HOST . '/includes/shortcodes/block-workflow.php';
require PATH_HOST . '/includes/shortcodes/block-product-transforms.php';
require PATH_HOST . '/includes/shortcodes/block-feedback.php';

add_action('init', function () {
  if (!function_exists('register_block_type')) return;
  global $registerBlock;
  if (!$registerBlock) return;
  foreach ($registerBlock as $register) {
    $blockType = Arr::get($register, 'block_type', '');
    $callback = Arr::get($register, 'callback', '');
    if (!$blockType || !$callback) continue;
    register_block_type($blockType, [ 'render_callback' => $callback ]);
  }
});
