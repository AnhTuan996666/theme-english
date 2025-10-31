<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/contact-button',
  'callback' => 'shortcode_block_contact_button'
];

function shortcode_block_contact_button($atts, $content)
{
  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block', '');
  $videoBackground = BlockHelper::process_config_video_background($config);
  $data = Arr::get($atts, 'data', []);
  $title = Arr::get($data, 'title');
  $items = Arr::get($atts, 'items', []);

  ob_start(); ?>
  <div class="block block-contact-button">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="wrap">
        <div class="background" style="<?= esc_attr($styleBlock); ?>"></div>
        <div class="wrapper-item">
          <div class="cover">
            <div class="into">
              <div class="ttl fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title; ?></div>
              <div class="desc" data-aos="fade-right" data-aos-duration="500"><?= $content; ?></div>
            </div>
            <?php if ($items): ?>
              <div class="contact" data-aos="fade-right" data-aos-duration="700">
                <?php foreach ($items as $key => $value): ?>
                <?php
                  $txt_button = Arr::get($value, 'txt_button');
                  if (!$txt_button) continue;
                ?>
                  <div class="contact-btn" style="background: <?= Arr::get($value, 'color', '#CA2033') ?>;">
                    <a href="<?= Arr::get($value, 'link_button.url'); ?>" target="<?= Arr::get($value, 'link_button.newTab') ? '_blank' : '' ?>"><?= Arr::get($value, 'txt_button'); ?></a>
                  </div>
                <?php endforeach; ?>
              </div>
            <?php endif; ?>
          </div>
        </div>
      </div>
    </div>
  </div><!-- .block-contact-button -->
<?php
  return ob_get_clean();
}
