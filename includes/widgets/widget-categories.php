<?php
global $registerWidget;
$registerWidget[] = [
  'block_type' => 'create-widget/widget-categories',
  'callback' => 'shortcode_widget_categories'
];

function shortcode_widget_categories($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'title', null);
  $taxonomy = Arr::get($data, 'taxonomy', null);
  $orderby = Arr::get($data, 'orderby', null);
  $order = Arr::get($data, 'order', null);
  $show_count = Arr::get($data, 'show_count', null);
  $show_empty = Arr::get($data, 'show_empty', null);
  $show_only_top_level = Arr::get($data, 'show_only_top_level', null);

  $args = [];
  if ($taxonomy) $args['taxonomy'] = $taxonomy;
  if ($orderby) $args['orderby'] = $orderby;
  if ($order) $args['order'] = $order;
  if ($show_count) $args['show_count'] = $show_count ? true : false;
  if ($show_empty) $args['show_empty'] = $show_empty ? true : false;
  if ($show_only_top_level) $args['show_only_top_level'] = $show_only_top_level ? true : false;

  $categories = PostHelper::get_cagegories(null, $args);

  ob_start(); ?>
  <?php if ($categories): ?>
  <div class="block block-widget block-widget-categories" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="title"><?= $title; ?></div>
      <?= $categories; ?>
    </div>
  </div><!-- .block-widget-categories -->
  <?php endif; ?>
<?php
  return ob_get_clean();
}
