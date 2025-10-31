<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/guarantee',
  'callback' => 'shortcode_block_guarantee'
];

function shortcode_block_guarantee($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'ttl');
  $text = Arr::get($data, 'txt');
  $img = Arr::get($data, 'img.url');

  ob_start(); ?>
  <div class="block block-guarantee">
    <?= $videoBackground; ?>
    <div class="container guarantee-inner">
      <div class="guarantee-head">
        <div class="ttl fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title; ?></div>
        <p class="txt" data-aos="fade-right" data-aos-duration="500"><?= $text; ?></p>
      </div>
      <?php if ($img): ?>
        <div class="wrap" data-aos="fade-right" data-aos-duration="500">
          <img src="<?= esc_attr($img); ?>" alt="img">
        </div>
      <?php endif; ?>
    </div>
  </div>
<?php
  return ob_get_clean();
}
