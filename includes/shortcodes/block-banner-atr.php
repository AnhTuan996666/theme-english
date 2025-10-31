<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/banner-atr',
  'callback' => 'shortcode_block_banner_atr'
];

function shortcode_block_banner_atr($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title_001 = Arr::get($data, 'title_001');
  $sub_title = Arr::get($data, 'subTitle');
  $text = Arr::get($data, 'text');
  $text_key = Arr::get($data, 'text_key');
  $img_001 = Arr::get($data, 'img_001.url');
  $img_002 = Arr::get($data, 'img_002.url');
  $items = Arr::get($atts, 'items',  []);
  $is_show_bg_inquiry_form  = Arr::get($data, 'is_show_bg_inquiry_form', false);
  $is_show_bg_system = Arr::get($data, 'is_show_bg_system', false);
  $class = trim(
    ($is_show_bg_system ? 'bg-system ' : '') .
      ($is_show_bg_inquiry_form ? 'bg-inquiry ' : '') .
      (!$is_show_bg_system && !$is_show_bg_inquiry_form ? 'banner-atr' : '')
  );
  $classBg = $is_show_bg_system ? "block-banner-system" : "block-banner-defaults";

  ob_start(); ?>
  <div class="block block-banner-atr <?= $classBg ?>" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <?php if ($is_show_bg_system || $is_show_bg_inquiry_form) : ?>
      <?php if($img_002) : ?>
        <img src="<?= esc_attr($img_002); ?>" alt="img-001" class="block-background-image">
      <?php endif ?>
    <?php endif; ?>
    <div class="container">
      <div class="text">
        <div class="title">
          <h4 class="ttl_001 fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title_001; ?></h4>
        </div>
        <p class="sub-ttl fs-3" data-aos="fade-right" data-aos-duration="600"><?= $sub_title; ?></p>
        <p class="txt fs-4" data-aos="fade-right" data-aos-duration="700"><?= $text; ?></p>
      </div>
      <?php if (!$is_show_bg_system) : ?>
        <div class="position-relative <?= $class ?>">
          <?php if ($text_key) : ?>
            <span class="text-key fs-1"><?= $text_key ?></span>
          <?php endif; ?>
          <?php if ($img_001): ?>
            <div class="img">
              <div class="img-item">
                <img src="<?= esc_attr($img_001); ?>" alt="img-002" />
              </div>
              <?php if ($items): ?>
                <?php foreach ($items as $item): ?>
                  <?php
                  $ttl = Arr::get($item, 'ttl');
                  $txt = Arr::get($item, 'text');
                  $notes = Arr::get($item, 'note', []);
                  $color = Arr::get($item, 'color');

                  ?>
                  <div class="item" style="background: <?= $color ?>">
                    <div class="wrap" style="background: <?= $color ?>">
                      <?php if($ttl) : ?>
                        <div class="title">
                          <h4 class="ttl"><?= $ttl ?></h4>
                        </div>
                      <?php endif; ?>
                      <?php if($ttl) : ?>
                        <div class="content">
                          <p class="txt"><?= $txt ?></p>
                        </div>
                      <?php endif; ?>
                      <?php if (!empty($notes)): ?>
                        <ul class="slug-list">
                          <?php foreach ($notes as $note): ?>
                            <li><?= $note ?></li>
                          <?php endforeach; ?>
                        </ul>
                      <?php endif; ?>
                    </div>
                  </div>
                <?php endforeach; ?>
              <?php endif; ?>
            </div>
          <?php endif; ?>
        </div>
      <?php endif; ?>
    </div>
  </div><!-- .block-banner-atr -->
<?php
  return ob_get_clean();
}
