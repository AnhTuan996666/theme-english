<?php
  $args = [
    'post_type' => POST_TYPE_CASE_STUDY,
    'post_status' => 'publish',
    'paged' => max(1, get_query_var('paged')),
  ];

  $keyword = filter_input(INPUT_GET, 'keyword');
  if ($keyword) $args['s'] = $keyword;

  $category = (array)Arr::get($_GET, 'category');
  $category = Arr::flattenArray($category);
  if($category) {
    $args['tax_query'][] = [
        'taxonomy' => TAXONOMY_CATEGORY_CASE_STUDY,
        'field' => 'term_id',
        'terms' => $category,
        'operator' => 'IN',
    ];
  }

  $tags = (array)Arr::get($_GET, 'tags');
  $tags = Arr::flattenArray($tags);
  if($tags) {
    $args['tax_query'][] = [
        'taxonomy' => TAXONOMY_TAG_CASE_STUDY,
        'field' => 'term_id',
        'terms' => $tags,
        'operator' => 'IN',
    ];
  }

  $the_query = new WP_Query($args);
?>

<?php get_template_part('templates/block/block-multi-search', 'multi-search'); ?>

<?php if ($the_query->have_posts()) : ?>
  <div class="block block-casestudy-list">
    <div class="content">
      <div class="container">
        <div class="list">
          <?php while ($the_query->have_posts()) : $the_query->the_post(); ?>
            <?php get_template_part('templates/loop/case', 'study'); ?>
          <?php endwhile; ?>
        </div>
      </div>
    </div>
  </div><!-- .block block-blogs-list -->
  <?php get_template_part('templates/elements/pagination', null, ['query' => $the_query]); ?>
<?php else: ?>
  <?php get_template_part('templates/elements/no', 'content'); ?>
<?php endif; ?>
<?php wp_reset_postdata(); ?>