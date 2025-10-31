<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/the-fox',
  'callback' => 'shortcode_block_thefox'
];

function shortcode_block_thefox($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'ttl');
  $desc = Arr::get($data, 'desc');
  $img = Arr::get($data, 'img.url');

  ob_start(); ?>

<div class="block block-thefox" id="the-fox" style="<?= esc_attr($styleBlock); ?>">
  <?= $videoBackground; ?>
  <div class="container">
    <div class="wrapper" data-aos="fade-right" data-aos-duration="400">
      <div class="content">
        <div class="title fs-0"><?=$title?></div>
        <div class="text">
          <p class="desc">
            <?=$desc?>
          </p>
        </div>
      </div>
      <div class="image">
        <img src="<?= $img ?>" alt="">
      </div>
    </div>
  </div>
</div>

<?php
  return ob_get_clean();
}
