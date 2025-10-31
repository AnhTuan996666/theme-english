<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-hero',
  'callback'   => 'shortcode_block_solution_hero'
];

function shortcode_block_solution_hero($atts, $content) {
  $data = Arr::get($atts, 'data', []);
  $title = Arr::get($data, 'title');
  $subtitle = Arr::get($data, 'subtitle');

  $config = Arr::get($atts, 'config',  []);
  $videoBackground = BlockHelper::process_config_video_background($config);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  
  ob_start();
?>
  <div class="block block-solution-hero" style="<?php echo esc_attr($styleBlock); ?>">
    <div class="container">
      <div class="wrap">
        <div class="row">
          <div class="col-12 col-lg-6 col-xl-5 order-2 order-lg-1 d-flex align-items-center">
            <div class="solution-hero__content">
              <div class="solution-hero__title" data-aos="fade-left" data-aos-duration="400"><?= $title ?></div>
              <div class="solution-hero__subtitle" data-aos="fade-left" data-aos-duration="400" data-aos-delay="100"><?= $subtitle ?></div>
            </div>
          </div>
          <div class="col-12 col-lg-6 col-xl-7 order-1 order-lg-2">
            <div class="solution-hero__video">
              <div class="video-wrapper">
              <?php echo $videoBackground; ?>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div><!-- .block-solution-hero -->
<?php
  return ob_get_clean();
} 