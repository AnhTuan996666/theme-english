<?php
global $registerWidget;
$registerWidget[] = [
  'block_type' => 'create-widget/widget-tags',
  'callback' => 'shortcode_widget_tags'
];

function shortcode_widget_tags($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'title', null);
  $show_count = Arr::get($data, 'show_count', null);

  $args = [];
  if ($show_count) $args['show_count'] = $show_count ? true : false;

  $tags = PostHelper::get_tags(null, $args);

  ob_start(); ?>
  <?php if ($tags): ?>
  <div class="block block-widget block-widget-tags" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="title"><?= $title; ?></div>
      <?= $tags; ?>
    </div>
  </div><!-- .block-widget-tags -->
  <?php endif; ?>
<?php
  return ob_get_clean();
}
