<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/banner',
  'callback' => 'shortcode_block_banner'
];

function shortcode_block_banner($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title_001 = Arr::get($data, 'title_001');
  $title_002 = Arr::get($data, 'title_002');
  $sub_title = Arr::get($data, 'subTitle');
  $text = Arr::get($data, 'text');
  $placeholder = Arr::get($data, 'placeholder');
  $img_001 = Arr::get($data, 'img_001.url');
  $img_002 = Arr::get($data, 'img_002.url');

  ob_start(); ?>
  <div class="block block-banner" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <?php if ($img_001): ?>
      <img src="<?= esc_attr($img_001); ?>" alt="img-001" class="block-background-image">
    <?php endif; ?>
    <div class="container">
      <div class="wrap">
        <div class="text">
          <div class="title">
            <div class="ttl_001 fs-0-0" data-aos="fade-right" data-aos-duration="400"><?= $title_001; ?></div>
            <div class="ttl_002 fs-0-0" data-aos="fade-right" data-aos-duration="500"><?= $title_002; ?></div>
          </div>
          <div class="sub-ttl fs-3" data-aos="fade-right" data-aos-duration="600"><?= $sub_title; ?></div>
          <div class="txt fs-4" data-aos="fade-right" data-aos-duration="700"><?= $text; ?></div>
          <form class="form js-block-banner-form" data-aos="fade-right" data-aos-duration="800" method="POST">
            <?php FormHelper::nonce_field(NONCE); ?>
            <input type="text" name="message" data-text="<?= esc_attr($placeholder); ?>" placeholder="<?= esc_attr($placeholder); ?>" class="fs-body js-typing-effect">
            <button type="submit"><span class="material-symbols-outlined">east</span></button>
          </form>
        </div>
        <?php if ($img_002): ?>
          <div class="img">
            <div data-aos="fade-left" data-aos-duration="1000">
              <img src="<?= esc_attr($img_002); ?>" alt="img-002"/>
              <div class="animation">
                <span class="circle-fill"></span>
              </div>
            </div>
          </div>
        <?php endif; ?>
      </div>
    </div>
  </div><!-- .block-banner -->
<?php
  return ob_get_clean();
}
