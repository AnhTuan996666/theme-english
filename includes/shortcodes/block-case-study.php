<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/case-study',
  'callback' => 'shortcode_block_case_study'
];

function shortcode_block_case_study($atts)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);
  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'ttl');
  $text = Arr::get($data, 'text');
  $btn_view = Arr::get($data, 'btn_view_link.url', '#');
  $new_tab  = Arr::get($data, 'btn_view_link.newTab', false);
  $btn_view_text = Arr::get($data, 'btn_view_text');
  $is_show_bg_solution = Arr::get($data, 'is_show_bg_solution', false);
  $code = rand(00000, 99999);
  $order = Arr::get($data, 'order', 'DESC');
  $number_post = Arr::get($data, 'number_post', 2);
  $category = Arr::get($data, 'category', '');
  $technology = Arr::get($data, 'technology', '');
  $tax_query = [];

  $args = [
    'post_type'      => POST_TYPE_CASE_STUDY,
    'post_status'    => 'publish',
    'order'          => $order,
    'posts_per_page' => $number_post,
  ];

  if (!empty($category)) {
    $terms = explode(',', $category);
    $terms = array_filter(array_map('trim', $terms));
    if (!empty($terms)) {
      $tax_query[] = [
        'taxonomy' => TAXONOMY_CATEGORY_CASE_STUDY,
        'field'    => 'slug',
        'terms'    => $terms,
        'operator' => 'IN',
      ];
    }
  }

  if (!empty($technology)) {
    $technology = explode(',', $technology);
    $technology = array_filter(array_map('trim', $technology));
    if (!empty($technology)) {
      $tax_query[] = [
        'taxonomy' => TAXONOMY_TECHNOLOGY_CASE_STUDY,
        'field'    => 'slug',
        'terms'    => $technology,
        'operator' => 'IN',
      ];
    }
  }

  if (!empty($tax_query)) {
    $args['tax_query'] = $tax_query;
  }

  $the_query = new WP_Query($args);

  if (!$the_query->have_posts()) {
    unset($args['tax_query']);
    $the_query = new WP_Query($args);
  }

  $custom_class = $is_show_bg_solution ? "case-study-solution" : null;
  ob_start(); ?>

  <div class="block block-case-study block-case-study-<?= $code; ?> <?= $custom_class; ?>" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container-fluid">
      <div class="row">
        <div data-aos="fade-left" class="left col-12 col-lg-4">
          <?php if ($title) : ?>
            <h3 class='ttl fs-1' data-aos='fade-right' data-aos-duration='400'><?= $title ?></h3>
          <?php endif; ?>
          <?php if ($text) : ?>
            <p class='txt fs-6' data-aos-duration='400'><?= $text ?></p>
          <?php endif; ?>
          <div class="btn-box">
            <a class="btn btn-danger" href="<?= esc_url($btn_view) ?>" <?= $new_tab ? 'target="_blank"' : '' ?>><?= $btn_view_text ?></a>
          </div>
        </div>

        <?php if ($the_query->have_posts()) : ?>
          <div class="right col-12 col-lg-8">
            <div class="slide-wrap">
              <div class="slide-content">
                <div class="swiper swiper-<?= $code ?> mySwiper2 studySwiper studySwiper-<?= $code ?>">
                  <div class="swiper-wrapper swiper-custom">
                    <?php while ($the_query->have_posts()) : $the_query->the_post(); ?>
                      <div class="swiper-slide">
                        <a href="<?php the_permalink(); ?>" class="item-link" target="_blank">
                          <div class="item" data-aos="fade-up">
                            <div class="img img_animate">
                              <?php
                              $description_work = get_post_meta(get_the_ID(), 'description_work', true);
                              if (has_post_thumbnail()) {
                                the_post_thumbnail('full');
                              } else {
                                echo '<img src="' . get_template_directory_uri() . '/assets/img/web/image-default.png" alt="Default Image">';
                              }
                              ?>
                            </div>
                            <div class="slug">
                              <p class="ttl text-truncate-2 fs-4"><?php the_title(); ?></p>
                              <div class="txt text-truncate-3"> <?= $description_work ?> </div>
                              <div class="box">
                                <p class="btn-read">Read more<i class="fa-solid fa-arrow-up"></i></p>
                              </div>
                            </div>
                          </div>
                        </a>
                      </div>
                    <?php endwhile; ?>
                  </div>
                </div>
                <div class="dot">
                  <div class="slide-navigation">
                    <div thumbsSlider="" class="swiper swiper-<?= $code ?> caseSwiper caseSwiper-<?= $code ?>">
                      <div class="swiper-wrapper align-items-center">
                        <?php
                        wp_reset_postdata();

                        while ($the_query->have_posts()) : $the_query->the_post(); ?>
                          <div class="swiper-slide">
                            <?php
                            if (has_post_thumbnail()) {
                              the_post_thumbnail('medium');
                            } else {
                              echo '<img src="' . get_template_directory_uri() . '/assets/img/web/image-default.png" alt="Default Image">';
                            }
                            ?>
                          </div>
                        <?php endwhile; ?>
                      </div>
                    </div>
                  </div>
                  <div class="box-button">
                    <div class="slide-button-prev slide-button-prev-<?= $code ?>"><i class="fa-solid fa-arrow-left-long"></i></div>
                    <div class="slide-button-next slide-button-next-<?= $code ?>"><i class="fa-solid fa-arrow-right-long"></i></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        <?php endif; ?>
        <?php
        wp_reset_postdata();
        ?>
      </div>
    </div>
  </div>
  <script>
    (function($) {
      $(function() {
        var swiperSlides = $(".caseSwiper-<?= $code ?> .swiper-slide, .studySwiper-<?= $code ?> .swiper-slide");
        var activeSlides = $(".slide-navigation .swiper-<?= $code ?> .swiper-slide-thumb-active");
        var swiperThumbs = new Swiper(".caseSwiper-<?= $code ?>", {
          loop: false,
          slidesPerView: 5,
          spaceBetween: 0,
          watchSlidesProgress: true,
          watchSlidesVisibility: true,
          observer: true,
          observeParents: true,
        });

        var swiperMain = new Swiper(".studySwiper-<?= $code ?>", {
          loop: true,
          slidesPerView: 1,
          spaceBetween: 50,
          autoplay: false,
          centeredSlides: false,
          observer: true,
          observeParents: true,
          thumbs: {
            swiper: swiperThumbs
          },
          navigation: {
            nextEl: ".slide-button-next-<?= $code ?>",
            prevEl: ".slide-button-prev-<?= $code ?>",
          },
          breakpoints: {
            320: {
              spaceBetween: 40,
              slidesPerView: "auto",
            },
            1200: {
              spaceBetween: 50,
              slidesPerView: "auto",
            },
          },
        });

        function updateLeftHeight() {
          var leftHeight = $(".block-case-study-<?= $code; ?> .left").outerHeight();
          var rightHeight = $(".block-case-study-<?= $code; ?> .right").outerHeight();

          if ($(window).width() > 992) {
            $(".block-case-study-<?= $code; ?> .right").css("min-height", Math.max(leftHeight, rightHeight) + "px");
          } else {
            $(".block-case-study-<?= $code; ?> .right").css("min-height", "auto");
          }
        }

        function updateLeftPosition() {
          var gutterX = 32;
          $(".container-fluid").get(0).style.setProperty('--bs-gutter-x', gutterX + "px");
          if ($(window).width() > 992) {
            var $container = $(".container");
            var $left = $(".block-case-study-<?= $code; ?> .left");
            var $right = $(".block-case-study-<?= $code; ?> .right");
            if ($container.length && $left.length) {
              var offsetLeft = $container.offset().left;
              var containerWidth = $container.outerWidth();
              var adjustedLeft = offsetLeft + (gutterX / 2);
              var leftWidth = (containerWidth - gutterX) / 4;
              var rightWidth = containerWidth - leftWidth - gutterX;
              $left.css({
                position: "absolute",
                left: `${adjustedLeft}px`,
                width: `${leftWidth}px`,
                padding: 0
              });
              if (window.innerWidth > 3000) {
                $right.css({
                  marginRight: `${-((containerWidth - gutterX) / 4) - 100}px`,
                  width: `${rightWidth}px`,
                });
              } else {
                $right.removeAttr("style");
              }
            }
          } else {
            $(".block-case-study-<?= $code; ?> .left").css({
              position: "unset",
              width: "100%",
              padding: "revert-layer"
            });
          }
        }

        $(window).on("resize", function() {
          updateLeftHeight();
          updateLeftPosition();
        });

        setTimeout(function() {
          updateLeftPosition();
          updateLeftHeight();
          swiperThumbs.update();
          swiperMain.update();
        }, 100);
      });
    })(jQuery);
  </script>
<?php
  return ob_get_clean();
}
