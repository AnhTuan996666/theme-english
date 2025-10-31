<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/certificate',
  'callback' => 'shortcode_block_certificate'
];

function shortcode_block_certificate($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'title');

  $items = Arr::get($atts, 'items',  []);

  ob_start(); ?>
  <div class="block block-certificate" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="ttl fs-headline" data-aos="fade-right" data-aos-duration="400"><span><?= $title; ?></span></div>
      <?php if ($items): ?>
      <div class="wrapper-item">
        <?php foreach ($items as $key => $item): ?>
          <?php
            $image = Arr::get($item, 'url');
            if (!$image) continue;
            $alt = Arr::get($item, 'alt');
          ?>
          <div class="item" data-aos="fade-up" data-aos-duration="<?= 400 + (((int)$key + 1) * 100); ?>"><img src="<?= esc_attr($image); ?>" alt="<?= esc_attr($alt); ?>"></div>
        <?php endforeach; ?>
      </div>
      <?php endif; ?>
    </div>
  </div><!-- .block-recognized -->
<?php
  return ob_get_clean();
}
