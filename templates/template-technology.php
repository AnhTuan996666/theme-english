<?php /* Template Name: Template Technology */ ?>
<?php get_header(); ?>
<main class="main-content">
  <?php if (have_posts()) : ?>
    <?php while (have_posts()) : the_post(); ?>
      <article id="page-<?php the_ID(); ?>" <?php post_class('page-template-blog'); ?>>
        <div class="page-content">
          
          <div class="block-single-content">
            <?php the_content(); ?>
          </div>
          <div class="container">
            <?php get_template_part('templates/block/block', 'technology'); ?>
          </div>

        </div><!-- .page-content -->
      </article><!-- .page-article -->
    <?php endwhile; ?>
  <?php endif; ?>
</main><!-- .main-content -->

<?php get_footer(); ?>
