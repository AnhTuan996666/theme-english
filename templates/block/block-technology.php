<?php
  $args = [
    'post_type' => POST_TYPE_TECHNOLOGY,
    'post_status' => 'publish',
    'paged' => max(1, get_query_var('paged')),
  ];
  $keyword = Arr::get($_GET, 'keyword');
  if ($keyword) $args['s'] = $keyword;
  $the_query = new WP_Query($args);
?>

<?php get_template_part('templates/block/block-form', 'search'); ?>

<?php if ($the_query->have_posts()) : ?>
  <div class="block block-blogs-list">
    <div class="container">
      <div class="wrapper-item">
        <?php while ($the_query->have_posts()) : $the_query->the_post(); ?>
          <?php get_template_part('templates/loop/technology'); ?>
        <?php endwhile; ?>
      </div>
    </div>
  </div><!-- .block block-blogs-list -->
  <?php get_template_part('templates/elements/pagination', null, ['query' => $the_query]); ?>
<?php else: ?>
  <?php get_template_part('templates/elements/no', 'content'); ?>
<?php endif; ?>
<?php wp_reset_postdata(); ?>