<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-labo-banner',
  'callback'   => 'shortcode_block_solution_labo_banner'
];

function shortcode_block_solution_labo_banner($atts, $content) {
  $data = Arr::get($atts, 'data', []);
  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');

  $title = Arr::get($data, 'title', '');
  $subtitle = Arr::get($data, 'subtitle', '');
  $description = Arr::get($data, 'description', '');
  $sub_description = Arr::get($data, 'sub_description', '');
  $main_image = Arr::get($data, 'main_image', '');
  $background_image = Arr::get($data, 'background_image', '');

  ob_start();
?>
  <div class="block block-solution-labo-banner" style="<?= esc_attr($styleBlock); ?>">
    <?php if ($background_image) : ?>
      <div class="labo-banner__background">
        <img src="<?= esc_url(Arr::get($background_image, 'url')); ?>" alt="<?= esc_attr(Arr::get($background_image, 'alt')); ?>">
      </div>
    <?php endif; ?>
    <div class="container">
      <div class="labo-banner__title" data-aos="fade-up" data-aos-duration="400"><?= $title; ?></div>
      <div class="labo-banner__subtitle" data-aos="fade-up" data-aos-delay="100" data-aos-duration="400"><?= $subtitle; ?></div>

      <div class="row">
        <div class="col-12 col-md-6 col-lg-5 col-xl-4">
          <div class="labo-banner-card">
            <div class="labo-banner-card__bubble" data-aos="fade-up" data-aos-delay="100" data-aos-duration="500">
              <div data-aos="flip-right" data-aos-delay="100" data-aos-duration="500"></div>
              <div data-aos="flip-right" data-aos-delay="200" data-aos-duration="500"></div>
              <div data-aos="flip-right" data-aos-delay="300" data-aos-duration="500"></div>
            </div>
            <div class="labo-banner-card__content" data-aos="fade-right" data-aos-delay="100" data-aos-duration="500">
              <?php if ($description) : ?>
                <div class="description"><?= $description; ?></div>
              <?php endif; ?>

              <?php if ($sub_description) : ?>
                <div class="sub-description"><?= $sub_description; ?></div>
              <?php endif; ?>
            </div>
            <div
              class="labo-banner-card__bubble labo-banner-card__bubble--bottom"
              data-aos="fade-down" data-aos-delay="100" data-aos-duration="500"
            >
              <div data-aos="flip-right" data-aos-delay="200" data-aos-duration="500"></div>
              <div data-aos="flip-right" data-aos-delay="300" data-aos-duration="500"></div>
              <div data-aos="flip-right" data-aos-delay="400" data-aos-duration="500"></div>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6 col-lg-7 col-xl-8 d-flex align-items-center">
          <div class="labo-banner__image" data-aos="fade-left" data-aos-delay="200" data-aos-duration="500">
            <?php if ($main_image) : ?>
              <img src="<?= esc_url(Arr::get($main_image, 'url')); ?>" alt="<?= esc_attr(Arr::get($main_image, 'alt')); ?>">
            <?php endif; ?>
          </div>
        </div>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
}