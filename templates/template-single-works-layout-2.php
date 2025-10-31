
<?php
/**
 * Template Name: Works Layout 2
 * Template Post Type: works
 */
?>
<?php get_header(); ?>
<main class="main-content">
  <?php if (have_posts()) : ?>
    <?php while (have_posts()) : the_post(); ?>
      <article id="page-<?php the_ID(); ?>" <?php post_class('page-template-full-width'); ?>>
        <div class="page-content">
          <div class="block-single-content">
            <?php the_content(); ?>
          </div>
        </div><!-- .page-content -->
      </article><!-- .page-article -->
    <?php endwhile; ?>
  <?php endif; ?>
</main><!-- .main-content -->

<?php get_footer(); ?>
