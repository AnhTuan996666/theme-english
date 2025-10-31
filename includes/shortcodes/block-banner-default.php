<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/banner-default',
  'callback' => 'shortcode_block_banner_default'
];
function shortcode_block_banner_default($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'title');
  $sub_title = Arr::get($data, 'subTitle');
  $img_001 = Arr::get($data, 'img_001.url');

  $breadcrumb = Arr::get($atts, 'breadcrumb',  []);
  $taxonomy = Arr::get($atts, 'taxonomy',  'category');

  ob_start(); ?>
  <div class="block block-banner-default" style="<?= esc_attr($styleBlock); ?>">
    <div class="wrap-bg">
      <?= $videoBackground; ?>
      <?php if ($img_001): ?>
        <img src="<?= esc_attr($img_001); ?>" alt="img-001" class="block-background-image">
      <?php endif; ?>
    </div>

    <div class="container">
      <div class="wrap">
        <div class="title fs-0 text-break text-truncate-3" data-aos="fade-right" data-aos-duration="400"><?= $title; ?></div>
        <?php if ($sub_title): ?>
          <div class="txt fs-4 text-break text-truncate-3" data-aos="fade-right" data-aos-duration="500"><?= $sub_title; ?></div>
        <?php endif; ?>
        <div class="breadcrumb">
          <?= CommonHelper::breadcrumb(['breadcrumb' => $breadcrumb, 'taxonomy' => $taxonomy]); ?>
        </div>
      </div>
    </div>

  </div><!-- .block-banner-default -->
<?php
  return ob_get_clean();
}
