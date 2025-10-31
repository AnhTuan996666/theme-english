<?php get_header(); ?>
<?php
  PostHelper::set_single_count();

  $exclue_post_ids = [];
  $exclue_post_ids[] = get_the_ID();
?>
<main class="main-content">
  <?php if (have_posts()) : ?>
    <?php while (have_posts()) : the_post(); ?>
      <article id="post-<?php the_ID(); ?>" <?php post_class('single-default'); ?>>

        <?php
          global $post;
          $image_url = PostHelper::get_post_image(true);
          $post_types = [
            'post' => ['option_id' => 'url_blogs', 'taxonomy' => null],
            POST_TYPE_TECHNOLOGY => ['option_id' => 'url_technology', 'taxonomy' => TAXONOMY_CATEGORY_TECHNOLOGY],
          ];
          $option_id = Arr::get($post_types, $post->post_type .'.option_id');
          $page_id = theme_options::get_theme_option('pages', $option_id);
          $breadcrumb = [];
          if ($page_id) {
            $breadcrumb[] = [
              'link' => get_the_permalink($page_id),
              'name' => get_the_title($page_id),
            ];
          }

          echo shortcode_block_banner_default([
            'config' => [
              'backgroundType' => "image",
              'backgroundSize' => 'cover',
              'backgroundPosition' => 'center center',
              'backgroundRepeat' => 'no-repeat',
              'backgroundImage' => [
                'type' => 'image',
                'url' => !empty($image_url) ? $image_url : get_theme_mod('image_default_banner', RESOURCE_HOST . '/assets/img/web/banner-default.jpg'),
              ],
            ],
            'data' => [
              'title' => '<strong>' . get_the_title('', false) . '</strong>',
              'subTitle' => category_description(),
              'img_001' => [
                'url' => RESOURCE_HOST . '/assets/img/web/block/banner/img-001.png',
                'type' => "image",
              ]
            ],
            'breadcrumb' => $breadcrumb,
            'taxonomy' => Arr::get($post_types, $post->post_type .'.taxonomy'),
          ], '');
        ?>

        <div class="page-content-layout-default">
          <div class="container">
            <div class="row">
              <div class="col-lg-3 col-md-12 sidebar-left">
                <div class="wrap-content">
                  <?php if (is_active_sidebar('widget-single-left')) dynamic_sidebar('widget-single-left'); ?>
                </div>
              </div>

              <div class="col-lg-6 col-md-12 main-content">
                <div class="block-single-content"><?php the_content(); ?></div>
                <?php
                  $next = get_previous_post();
                  $prev = get_next_post();

                  $disableNext = !$next || $next->ID == get_the_ID();
                  $disablePrev = !$prev || $prev->ID == get_the_ID();
                ?>
                <div class="block block-navigation">
                  <div class="container">
                    <div class="wrapper-item">
                      <div class="item prev <?= $disablePrev ? 'disabled' : ''; ?>">
                        <a href="<?= get_the_permalink($prev) ?>" class="animation-gradient text-color-gradient"><i class="fa-solid fa-left-long"></i> <strong><?= __('PREV POST', 'vietis'); ?></strong></a>
                      </div>
                      <div class="item next <?= $disableNext ? 'disabled' : ''; ?>">
                        <a href="<?= get_the_permalink($next) ?>" class="animation-gradient text-color-gradient"><strong><?= __('NEXT POST', 'vietis'); ?></strong> <i class="fa-solid fa-right-long"></i></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="col-lg-3 col-md-12 sidebar-right">
                <div class="wrap-content">
                  <?php if (is_active_sidebar('widget-single-right')) dynamic_sidebar('widget-single-right'); ?>
                </div>
              </div>
            </div>
          </div>
        </div><!-- .page-content-layout -->

      </article><!-- .page-article -->
    <?php endwhile; ?>
  <?php endif; ?>
</main><!-- .main-content -->

<?php get_footer(); ?>