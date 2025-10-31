<?php

global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/result',
  'callback' => 'shortcode_block_result',
];

function shortcode_block_result($atts, $content = null)
{
  $data = Arr::get($atts, 'data', []);
  $title = Arr::get($data, 'title', '');
  $backgroundImage = Arr::get($data, 'backgroundImage', []);

  $overviews = Arr::get($atts, 'overviews', []);
  $details = Arr::get($atts, 'details', []);

  $bgImageUrl = !empty($backgroundImage['url'])
    ? $backgroundImage['url']
    : Arr::get($atts, 'config.backgroundImage.url', '');

  $bgImageAlt = !empty($backgroundImage['alt'])
    ? $backgroundImage['alt']
    : Arr::get($atts, 'config.backgroundImage.alt', '');

  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');

  ob_start();
?>
  <div class="block block-result" style="<?php echo esc_attr($styleBlock); ?>">
    <div class="container">
      <h2 class="block-result__title" data-aos="fade-right" data-aos-duration="400"><?php echo wp_kses_post($title); ?></h2>
      <div class="row">
        <div class="col-12 col-lg-6">
          <div class="block-result__overview">
            <div class="background-image" data-aos="fade-right" data-aos-duration="400">
              <?php if ($bgImageUrl): ?>
                <img src="<?php echo esc_url($bgImageUrl); ?>" alt="<?php echo esc_attr($bgImageAlt); ?>">
              <?php endif; ?>
            </div>
            <div class="result-overview">
              <div class="result-overview__stats">
                <?php foreach ($overviews as $item): ?>
                  <div class="stat-item" data-aos="flip-left" data-aos-duration="400">
                    <?php if (!empty($item['icon'])): ?>
                      <div class="stat-icon">
                        <img src="<?php echo esc_attr($item['icon']); ?>"
                          alt="<?php echo esc_attr($item['alt'] ?? ''); ?>">
                      </div>
                    <?php endif; ?>
                    <?php if (!empty($item['number'])): ?>
                      <div class="stat-number"><?php echo wp_kses_post($item['number']); ?></div>
                    <?php endif; ?>
                    <?php if (!empty($item['desc'])): ?>
                      <div class="stat-desc"><?php echo wp_kses_post($item['desc']); ?></div>
                    <?php endif; ?>
                  </div>
                <?php endforeach; ?>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 col-lg-6">
          <div class="block-result__content">
            <?php foreach ($details as $section): ?>
              <div class="result-section">
                <div class="result-section__header" data-aos="fade-right" data-aos-duration="400">
                  <?php if (!empty($section['icon'])): ?>
                    <img src="<?php echo esc_attr($section['icon']); ?>"
                      alt="<?php echo esc_attr($section['title'] ?? ''); ?>">
                  <?php endif; ?>
                  <?php if (!empty($section['title'])): ?>
                    <h4><?php echo wp_kses_post($section['title']); ?></h4>
                  <?php endif; ?>
                </div>
                <?php if (!empty($section['contents'])): ?>
                  <div class="result-section__stats">
                    <?php foreach ($section['contents'] as $item): ?>
                      <div class="stat-item" data-aos="flip-left" data-aos-duration="400">
                        <?php if (!empty($item['number'])): ?>
                          <div class="stat-number"><?php echo wp_kses_post($item['number']); ?></div>
                        <?php endif; ?>
                        <?php if (!empty($item['desc'])): ?>
                          <div class="stat-desc"><?php echo wp_kses_post($item['desc']); ?></div>
                        <?php endif; ?>
                      </div>
                    <?php endforeach; ?>
                  </div>
                <?php endif; ?>
              </div>
            <?php endforeach; ?>
          </div>
        </div>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
}
