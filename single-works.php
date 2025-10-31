<?php get_header(); ?>
<main class="main-content">
  <?php if (have_posts()) : ?>
    <?php while (have_posts()) : the_post(); ?>
      <article id="post-<?php the_ID(); ?>" <?php post_class('single-default'); ?>>
        <?php
          global $post;
          $image_url = PostHelper::get_post_image(true);
          $title = get_the_title('', false);
          $client = get_post_meta(get_the_ID(), 'client', true );
          $industry = get_post_meta(get_the_ID(), 'industry', true);
          $solution = get_post_meta(get_the_ID(), 'solution', true);
          $subttl_work = get_post_meta(get_the_ID(), 'subttl_work', true);
          $description_work = get_post_meta(get_the_ID(), 'description_work', true);
          $post_types = [
            'post' => ['option_id' => 'url_blogs', 'taxonomy' => null],
            POST_TYPE_TECHNOLOGY => ['option_id' => 'url_technology', 'taxonomy' => TAXONOMY_CATEGORY_TECHNOLOGY],
          ];
          $technologies = get_the_terms(get_the_ID(), TAXONOMY_TECHNOLOGY_CASE_STUDY);
        ?>

        <!-- Block Banner  -->
        <div class="block block-banner-casestudy">
          <div class="container">
            <div class="wrap">
              <div class="info">
                <div class="title fs-0" data-aos="fade-right" data-aos-duration="400"><strong><?= $title?></strong></div>
                <div class="txt" data-aos="fade-right" data-aos-duration="500">
                  <?php if(!empty($subttl_work)): ?>
                  <h3 class="fs-3"><strong><?= $subttl_work ?></strong></h3>
                  <?php endif; ?>
                  <?php if(!empty($description_work)): ?>
                  <h4 class="fs-4"><?= $description_work ?></h4>
                  <?php endif; ?>
                </div>
              </div>

              <div class="overview">
                <?php if(!empty($image_url)): ?>
                  <img src="<?= $image_url ?>" alt="<?= $title?>" class="img" data-aos="fade-right">
                <?php endif; ?>

                <?php if(!empty($solution) && !empty($client) && !empty($industry)): ?>
                <div class="desc" data-aos="fade-left">
                  <h3 class="ttl fs-3"><strong><?= __('Project Overview', 'vietis'); ?></strong></h3>
                  <div class="list-project">
                    <?php if(!empty($client)): ?>
                    <div class="list-project-item">
                      <h4 class="label"><?= __('Client', 'vietis'); ?></h4>
                      <h4 class="description"><?= $client ?></h4>
                    </div>
                    <?php endif ?>
                    <?php if(!empty($industry)): ?>
                    <div class="list-project-item">
                      <h4 class="label"><?= __('Industry', 'vietis'); ?></h4>
                      <h4 class="description"><?= $industry ?></h4>
                    </div>
                    <?php endif ?>
                    <?php if(!empty($solution)): ?>
                    <div class="list-project-item">
                      <h4 class="label"><?= __('Solution Type', 'vietis'); ?></h4>
                      <h4 class="description"><?= $solution ?></h4>
                    </div>
                    <?php endif ?>
                  </div>
                </div>
                <?php endif; ?>
              </div>
              <?php if(!empty($technologies)): ?>
              <div class="technology">
                <h3 class="ttl fs-3"><strong><?= __('Technologies Used', 'vietis'); ?></strong></h3>
                <ul class="technology-list">
                  <?php
                    foreach($technologies as $key => $item) {
                      $term_meta = get_term_meta($item->term_id, 'category-image-id', true);
                      $image = wp_get_attachment_image($term_meta, 'full');
                      if($image !== null && $image !== "" && $image !== false):
                  ?>
                  <li class="item" data-aos="fade-up" data-aos-delay="<?= ($key+1) * 50 ?>"><?= $image ?></li>
                  <?php endif; } ?>
                </ul>
              </div>
              <?php endif; ?>
            </div>
          </div>

        </div><!-- .block-banner-casestudy -->

        <!-- Block Content  -->
        <div class="page-content-layout">
          <div class="container-fluid">
            <div class="row">
              <div class="col-12">
                <div class="block-single-content">
                  <?php the_content(); ?>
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
