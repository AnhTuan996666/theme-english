<?php get_header(); ?>
<main class="main-content">
  <article <?php post_class('taxonomy-default'); ?>>
    
    <div class="page-content">

      <?php
        $category = get_queried_object();
        $category_id = $category->term_id;
        $image_id = get_term_meta($category_id, '_meta_image_id', true);
        $image_url = wp_get_attachment_url($image_id);

        $blogs_page_id = theme_options::get_theme_option('pages', 'url_technology');
        $breadcrumb = [];
        if ($blogs_page_id) {
          $breadcrumb[] = [
            'link' => get_the_permalink($blogs_page_id),
            'name' => get_the_title($blogs_page_id),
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
            'title' => '<strong>' . single_cat_title('', false) . '</strong>',
            'subTitle' => category_description(),
            'img_001' => [
              'url' => RESOURCE_HOST . '/assets/img/web/block/banner/img-001.png',
              'type' => "image",
            ]
          ],
          'breadcrumb' => $breadcrumb,
        ], '');
      ?>

      <div class="container">
        <?php get_template_part('templates/block/block-form', 'search'); ?>
        <?php wp_reset_postdata(); ?>
        <?php if (have_posts()) : ?>
          <div class="block block-blogs-list">
            <div class="wrapper-item">
              <?php while (have_posts()) : the_post(); ?>
                <?php get_template_part('templates/loop/technology'); ?>
              <?php endwhile; ?>
            </div>
          </div><!-- .block block-blogs-list -->
          <?php get_template_part('templates/elements/pagination'); ?>
        <?php else : ?>
          <?php get_template_part('templates/elements/no', 'content'); ?>
        <?php endif; ?>
      </div>

    </div><!-- .page-content-layout -->

  </article><!-- .page-article -->
</main><!-- .main-content -->

<?php get_footer(); ?>