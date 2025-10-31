<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/business-impact',
  'callback' => 'shortcode_block_business_impact'
];

function shortcode_block_business_impact($atts)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);
  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'ttl');
  $is_show_item_three  = Arr::get($data, 'is_show_item_three', false);
  $is_show_item_two = Arr::get($data, 'is_show_item_two', false);
  $items = Arr::get($atts, 'items',  []);
  ob_start(); ?>

  <div class="block block-business" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <?= !empty($title) ? "<div data-aos='fade-left'><h3 class='title text-center fs-1' data-aos='fade-right' data-aos-duration='400'>$title</h3></div>" : "" ?>
      <div class="business-box">
        <div class="row">
          <?php if ($items): ?>
            <?php foreach ($items as $key => $item): ?>
              <?php
              $ttl = Arr::get($item, 'ttl');
              $color = Arr::get($item, 'color');
              $txt = Arr::get($item, 'txt');
              $image = Arr::get($item, 'image.url');
              $notes = Arr::get($item, 'note', []);
              $percent = Arr::get($item, 'percent');
              $alt = Arr::get($item, 'image.type');
              if (!$image) continue;
              ?>
              <div class="col-12 col-md-6 mb-4 mb-lg-3 <?= $is_show_item_three ? 'col-lg-4  item_three' : ($is_show_item_two ? 'col-lg-6' : 'col-lg-3') ?>" data-aos="flip-up" data-aos-duration="<?= 400 + (((int)$key + 1) * 100); ?>">
                <div class="business-item<?= ($color != "#fff") ? " p-2" : "" ?>"  style="background: <?= $color ?>">
                  <div class="img img_animate">
                    <img src="<?= esc_attr($image); ?>" alt="<?= esc_attr($alt. "-" . $key); ?>" />
                  </div>
                  <div class="slug">
                    <?php if(!$is_show_item_three) : ?>
                      <h4 class='ttl text-truncate-2'><?= $ttl ?></h4>
                    <?php endif; ?>
                    <?php if($is_show_item_three) : ?>
                      <p class='percent'><?= $percent ?></p>
                    <?php endif; ?>
                    <?php if(!$is_show_item_two) : ?>
                    <p class='txt text-truncate-3'><?= $txt ?></p>
                    <?php endif; ?>
                    <?php if($is_show_item_two ) : ?>
                      <?php if (!empty($notes)): ?>
                        <ul class="slug-list">
                          <?php foreach ($notes as $note): ?>
                            <li><?= $note ?></li>
                          <?php endforeach; ?>
                        </ul>
                      <?php endif; ?>
                    <?php endif; ?>
                  </div>
                </div>
              </div>
            <?php endforeach; ?>
          <?php endif; ?>
        </div>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
}
