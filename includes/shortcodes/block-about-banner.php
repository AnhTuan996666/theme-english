<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/about-banner',
  'callback' => 'shortcode_block_about_banner'
];

function shortcode_block_about_banner($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'ttl');
  $text = Arr::get($data, 'txt');
  $role = Arr::get($data, 'role');
  $img_001 = Arr::get($data, 'img_001.url');
  $img_002 = Arr::get($data, 'img_002.url');


  ob_start(); ?>

  <div class="block block-about-banner js-hero" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <?php if ($img_002): ?>
      <img src="<?= esc_attr($img_002); ?>" alt="img-002" class="block-background-image">
    <?php endif; ?>
    <div class="container">
      <div class="wrapper">
        <div class="content">
          <div class="ttl fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title;?></div>
          <div class="block block-breadcrumbs"><ul><li><a href="/">Home</a></li><li>About Us</li></ul></div>
          <p class="txt" data-aos="fade-right" data-aos-duration="500"><?= $text; ?></p>
          <div class="role">
            <p class="desc"><?= $role; ?></p>
          </div>
        </div>
        <?php if ($img_001): ?>
          <div class="img" data-aos="fade-right" data-aos-duration="500">
            <img src="<?= esc_attr($img_001); ?>" alt="img-001">
          </div>
        <?php endif; ?>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
}
