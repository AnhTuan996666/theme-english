<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-use-case',
  'callback' => 'shortcode_block_solution_use_case'
];

function shortcode_block_solution_use_case($atts, $content)
{
  $data = Arr::get($atts, 'data', []);
  $title = Arr::get($data, 'title', '');
  $subtitle = Arr::get($data, 'subtitle', '');
  $items = Arr::get($atts, 'items', []);
  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block', '');
  $code = rand(00000, 99999);
  
  ob_start(); ?>
  <div class="block block-solution-use-case block-solution-use-case-<?= $code; ?>" style="<?= esc_attr($styleBlock); ?>">
      <div class="container">
        <?php if (!empty($title) || !empty($subtitle)) : ?>
          <div class="solution-use-case__header">
            <?php if (!empty($title)) : ?>
              <div class="solution-use-case__title" data-aos="fade-up" data-aos-duration="400">
                <?php echo wp_kses_post($title); ?>
              </div>
            <?php endif; ?>
            <?php if (!empty($subtitle)) : ?>
              <div class="solution-use-case__subtitle" data-aos="fade-up" data-aos-duration="400" data-aos-delay="100">
                <?php echo wp_kses_post($subtitle); ?>
              </div>
            <?php endif; ?>
          </div>
        <?php endif; ?>

        <?php if (!empty($items)) : ?>
          <div class="solution-use-case__slider" data-aos="fade-up" data-aos-duration="400" data-aos-delay="200">
            <div class="swiper solution-use-case-swiper solution-use-case-swiper-<?= $code; ?>">
              <div class="swiper-wrapper">
                <?php foreach ($items as $item) : ?>
                  <?php 
                    $position = Arr::get($item, 'position', 'left');
                    $image = Arr::get($item, 'image', '');
                  ?>
                  <div class="swiper-slide slide-<?= $position; ?>">
                    <!-- Background Layer -->
                    <?php if (!empty($image)) : ?>
                      <div class="slide-image" style="background-image: url('<?= $image ?>');"></div>
                    <?php endif; ?>
                    
                    <!-- Content Layer -->
                    <div class="slide-content">
                      <div class="content-inner">
                        <h3 class="title"><?= Arr::get($item, 'title', '') ?></h3>
                        <?php if (!empty($item['contents'])) : ?>
                          <div class="content-list">
                            <?php foreach (Arr::get($item, 'contents', []) as $content) : ?>
                              <div class="content-item">
                                <div class="icon-bullet">
                                  <img src="<?= esc_url(get_template_directory_uri() . '/assets/img/web/block/solution/labo/ico-target.svg'); ?>" alt="ico-target">
                                </div>
                                <?= $content ?>
                              </div>
                            <?php endforeach; ?>
                          </div>
                        <?php endif; ?>
                      </div>
                    </div>
                  </div>
                <?php endforeach; ?>
              </div>

              <div class="swiper-pagination"></div>
            </div>
          </div>
          <script>
            jQuery(document).ready(function($) {
              new Swiper(".solution-use-case-swiper-<?= $code; ?>", {
                slidesPerView: 1,
                spaceBetween: 0,
                speed: 1000,
                loop: <?= json_encode(Arr::get($config, 'loop', true)); ?>,
                centeredSlides: true,
                breakpoints: {
                  992: {
                    slidesPerView: 1,
                    spaceBetween: 30,
                    effect: "slide",
                    width: 900
                  },
                  1200: {
                    slidesPerView: 1.2,
                    spaceBetween: 30,
                    effect: "slide",
                    // width: 950
                  }
                },
                autoplay: {
                  enabled: <?= json_encode(Arr::get($config, 'autoplay.enabled', true)); ?>,
                  delay: <?= Arr::get($config, 'autoplay.delay', 10000); ?>,
                  disableOnInteraction: false,
                },
                navigation: {
                  nextEl: ".block-solution-use-case-<?= $code; ?> .swiper-button-next",
                  prevEl: ".block-solution-use-case-<?= $code; ?> .swiper-button-prev",
                },
                pagination: {
                  el: ".block-solution-use-case-<?= $code; ?> .swiper-pagination",
                  clickable: true,
                }
              });
            });
          </script>
        <?php endif; ?>
      </div>
    </div>
<?php
  return ob_get_clean();
}

function enqueue_swiper_admin() {
    wp_enqueue_style('swiper-css', RESOURCE_HOST . '/assets/libs/swiper/swiper-bundle.min.css');
    wp_enqueue_script('swiper-js', RESOURCE_HOST . '/assets/libs/swiper/swiper-bundle.min.js', array(), null, true);
}

add_action('admin_enqueue_scripts', 'enqueue_swiper_admin');
