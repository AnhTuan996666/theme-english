<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/contact',
  'callback' => 'shortcode_block_contact'
];

function shortcode_block_contact($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);
  $code = rand(0000, 9999);
  $data = Arr::get($atts, 'data',  []);
  $items = Arr::get($atts, 'items',  []);

  $title = Arr::get($data, 'title');
  $desc = Arr::get($data, 'desc');
  $label = Arr::get($data, 'label',  []);
  $placeholder = Arr::get($data, 'placeholder',  []);

  ob_start(); ?>
  <div class="block block-contact">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="wrap">
        <div class="background" style="<?= esc_attr($styleBlock); ?>"></div>
        <div class="wrapper-item">
          <div class="item left">
            <div class="ttl fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title; ?></div>
            <div class="txt fs-4" data-aos="fade-right" data-aos-duration="500"><?= $desc; ?></div>
          </div>
          <div class="item right">
            <?php get_template_part('templates/elements/form', 'contact', ['label' => $label, 'placeholder' => $placeholder]); ?>
          </div>
        </div>
      </div>
    </div>
  </div><!-- .block-contact -->
<?php
  return ob_get_clean();
}