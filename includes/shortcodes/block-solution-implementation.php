<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-implementation',
  'callback' => 'shortcode_block_solution_implementation'
];

function shortcode_block_solution_implementation($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title_001 = Arr::get($data, 'title_001');
  $text = Arr::get($data, 'text');
  $img_001 = Arr::get($data, 'img_001.url');
  $img_002 = Arr::get($data, 'img_002.url');
  $items = Arr::get($atts, 'items',  []);
  $is_show_bg_inquiry_form  = Arr::get($data, 'is_show_bg_inquiry_form', false);
  $is_show_bg_system = Arr::get($data, 'is_show_bg_system', false);
  $class = trim(
    ($is_show_bg_system ? 'gird-tow' : '') .
      ($is_show_bg_inquiry_form ? 'gird-four' : '') .
      (!$is_show_bg_system && !$is_show_bg_inquiry_form ? 'gird-default' : '')
  );

  $class_item = trim(
    ($is_show_bg_system ? 'item-two' : '') .
      ($is_show_bg_inquiry_form ? 'item-four' : '') .
      (!$is_show_bg_system && !$is_show_bg_inquiry_form ? 'item-default' : '')
  );

  $classBg = $is_show_bg_system ? "block-banner-system" : "block-banner-defaults";

  ob_start(); ?>
  <div class="block block-solution-pelement <?= $classBg ?>" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="text">
        <div class="title">
          <?php if ($is_show_bg_system) : ?>
            <h4 class="ttl_001 fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title_001; ?></h4>
          <?php endif; ?>
          <?php if (!$is_show_bg_system) : ?>
            <div class="img-item">
              <img src="<?= esc_attr($img_001); ?>" alt="img-002" />
            </div>
          <?php endif; ?>
        </div>
        <?php if ($is_show_bg_system) : ?>
          <p class="txt fs-4" data-aos="fade-right" data-aos-duration="700"><?= $text; ?></p>
        <?php endif; ?>
      </div>
      <div class="position-relative <?= $class ?>">
        <div class="img">
          <?php if ($items): ?>
            <?php foreach ($items as $key =>  $item): ?>
              <?php
              $ttl = Arr::get($item, 'ttl');
              $txt = Arr::get($item, 'text');
              $notes = Arr::get($item, 'note', []);
              $color = Arr::get($item, 'color');
              $img = Arr::get($item, 'image.url');
              if (!$img) continue;
              $key =  $key + 1;
              ?>
              <div class="item <?= $class_item ?>" data-aos="fade-right" data-aos-duration="400" style="background: <?= $color ?>">
                <div class="wrap" style="background: <?= $color ?>">
                  <span class="step">
                    <?= ($is_show_bg_system || $is_show_bg_inquiry_form ? "<span class='txt'>Step</span>" : "") . ($key < 10 ? "0$key" : $key) ?>
                  </span>
                  <?php if ($is_show_bg_system || $is_show_bg_inquiry_form) : ?>
                    <div class="icon">
                      <img src="<?= esc_attr($img); ?>" alt="<?= "icon-" . esc_attr($key + 1); ?>" />
                    </div>
                  <?php endif ?>
                  <div class="slug">
                    <div class="title">
                      <h4 class="ttl fs-4"><?= $ttl ?></h4>
                    </div>
                    <div class="content">
                      <p class="txt mb-0"><?= $txt ?></p>
                    </div>
                  </div>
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
        <?php if ($is_show_bg_system) : ?>
          <div class="right">
            <div data-aos="fade-left" class="img-right h-100">
              <img src="<?= esc_attr($img_002); ?>" class="h-100" alt="img-002" />
            </div>
          </div>
          <?php endif; ?>
      </div>
    </div>
  </div><!-- .block-solution-pelement-->
<?php
  return ob_get_clean();
}
