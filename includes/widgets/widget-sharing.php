<?php
global $registerWidget;
$registerWidget[] = [
  'block_type' => 'create-widget/widget-share',
  'callback' => 'shortcode_widget_share'
];

function shortcode_widget_share($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'title', null);  

  $items = [ 'facebook', 'twitter', 'pinterest', 'linkedin', 'reddit', 'whatsapp', 'telegram'];
  $exclude = [];
  foreach ($items as $item) {
    $value = Arr::get($data, $item, false);  
    if (!$value) {
      $exclude[] = $item;
    }
  }

  ob_start(); ?>
  <div class="block block-widget-sharing" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="title"><?= $title; ?></div>
      <?= PostHelper::share_link($exclude); ?>
    </div>
  </div><!-- .block-widget-sharing -->
<?php
  return ob_get_clean();
}
