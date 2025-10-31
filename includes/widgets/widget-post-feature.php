<?php
global $registerWidget;
$registerWidget[] = [
  'block_type' => 'create-widget/widget-post-feature',
  'callback' => 'shortcode_widget_post_feature'
];

function shortcode_widget_post_feature($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'title', null);
  $post_type = Arr::get($data, 'post_type', null);
  $orderby = Arr::get($data, 'orderby', null);
  $order = Arr::get($data, 'order', null);
  $posts_per_page = (int)Arr::get($data, 'posts_per_page', 6);

  global $exclue_post_ids, $post;

  $args = [
    'post_status' => 'publish',
    'posts_per_page' => $posts_per_page ?? 6,
    'post__not_in' => (array)$exclue_post_ids,
    // 'meta_query' => [
    //     'relation' => 'OR',
    //     'view_count_exists' => [
    //         'key' => KEY_COUNT_VIEW,
    //         'compare' => 'EXISTS',
    //     ]
    // ],
  ];

  if ($post_type) {
    $args['post_type'] = $post_type;
  } else {
    $args['post_type'] = $post->post_type;
  }

  if ($orderby) $args['orderby'] = $orderby;
  if ($order) $args['order'] = $order;

  $the_query = new WP_Query($args);
  ob_start(); ?>
  <div class="block block-widget block-widget-post-feature" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="title"><?= $title; ?></div>
      <?php if ($the_query->have_posts()) : ?>
        <div class="wrapper-item">
          <?php while ($the_query->have_posts()) : $the_query->the_post(); ?>
            <?php get_template_part('templates/loop/feature', 'sidebar'); ?>
          <?php endwhile;  ?>
        </div>
      <?php else: ?>
        <?php get_template_part('templates/elements/no', 'content'); ?>
      <?php endif; ?>
    </div>
  </div><!-- .block-widget-sharing -->
<?php
  wp_reset_postdata();
  return ob_get_clean();
}
