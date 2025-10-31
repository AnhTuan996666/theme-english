<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/product-transforms',
  'callback' => 'shortcode_block_product_transforms'
];

function shortcode_block_product_transforms($atts, $content)
{
  $data = Arr::get($atts, 'data', []);
  $title_001 = Arr::get($data, 'title_001', '');
  $title_002 = Arr::get($data, 'title_002', '');
  $powers = Arr::get($atts, 'powers', []);
  $items = Arr::get($atts, 'items', []);
  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block', '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  ob_start(); ?>
  <div class="block block-product-transforms" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="title" data-aos="fade-up" data-aos-duration="400">
          <div class="ttl_001 fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title_001; ?></div>
          <div class="ttl_002 fs-0" data-aos="fade-right" data-aos-duration="500"><?= $title_002; ?></div>
      </div>

      <div class="product-transforms-tabs">

        <div class="tab-content" data-aos="fade-up" data-aos-duration="400">
          <?php foreach ($powers as $index => $power) : ?>
            <div>
              <div class="power-content">

                <div class="row">

                  <div class="col col-12 ">
                    <div class="comparison-blocks">
                      <div class="not-good-block">
                        <div class="comparison-header">
                          <span class="icon">
                            <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/product-transforms/icon-002.svg'); ?>" alt="traditional">
                          </span>
                          <h4><?= wp_kses_post(Arr::get($power, 'notGoods.title', '')); ?></h4>
                        </div>
                        <div class="block-content">
                          <?php
                          $notGoodItems = Arr::get($power, 'notGoods.items', []);
                          foreach ($notGoodItems as $item) :
                          ?>
                            <div class="item">
                              <span class="item-icon">
                                <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/product/kaiva/ico-donot.svg'); ?>" alt="minus">
                              </span>
                              <span class="text"><?= wp_kses_post($item); ?></span>
                            </div>
                          <?php endforeach; ?>
                        </div>
                      </div>

                      <div class="middle-block">
                        <?php foreach ($items as $key => $item): ?>
                          <?php
                            $image = Arr::get($item, 'url');
                            if (!$image) continue;
                            $alt = Arr::get($item, 'alt');
                          ?>
                        <div class="img"><img src="<?= esc_attr($image); ?>" alt="<?= esc_attr($alt); ?>"></div>
                        <?php endforeach; ?>
                      </div>

                      <div class="good-block">
                        <div class="comparison-header">
                          <span class="icon">
                            <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/product-transforms/icon-001.svg'); ?>" alt="ai-powered">
                          </span>
                          <h4><?= wp_kses_post(Arr::get($power, 'goods.title', '')); ?></h4>
                        </div>
                        <div class="block-content">
                          <?php
                          $goodItems = Arr::get($power, 'goods.items', []);
                          foreach ($goodItems as $item) :
                          ?>
                            <div class="item">
                              <span class="item-icon">
                                <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/product/kaiva/ico-happy.svg'); ?>" alt="check">
                              </span>
                              <span class="text"><?= wp_kses_post($item); ?></span>
                            </div>
                          <?php endforeach; ?>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <?php if (!empty(Arr::get($power, 'example'))) : ?>
                  <div class="example">
                    <div><?= wp_kses_post(Arr::get($power, 'example', '')); ?></div>
                  </div>
                <?php endif; ?>
              </div>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
}
