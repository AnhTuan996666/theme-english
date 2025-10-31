<?php

global $registerBlock;

$registerBlock[] = [
  'block_type' => 'create-block/insight',
  'callback' => 'shortcode_block_insight',
];

function shortcode_block_insight($atts, $content = null)
{
  if (!is_array($atts)) {
    $atts = [];
  }

  $data = isset($atts['data']) ? $atts['data'] : [];
  $config = isset($atts['config']) ? $atts['config'] : [];

  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');

  $title = isset($data['title']) ? $data['title'] : '';
  $description = isset($data['description']) ? $data['description'] : '';

  $posts_per_page = isset($config['posts_per_page']) ? $config['posts_per_page'] : 4;
  $order_by = isset($config['order_by']) ? $config['order_by'] : 'date';
  $order = isset($config['order']) ? $config['order'] : 'DESC';

  $categories = [];
  $configCategories = Arr::get($config, 'categories', []);
  
  if (is_array($configCategories)) {
    foreach ($configCategories as $category) {
      $slug = Arr::get($category, 'slug');
      $post_type = Arr::get($category, 'post_type', 'post');
      
      $args = [
        'post_type' => $post_type,
        'posts_per_page' => $posts_per_page,
        'orderby' => $order_by,
        'order' => $order
      ];

      $posts = get_posts($args);

      $categories[] = [
        'slug' => $slug,
        'post_type' => $post_type,
        'tag_type' => Arr::get($category, 'tag_type', 'tag-technology'),
        'label' => Arr::get($category, 'label', ''),
        'posts' => $posts
      ];
    }
  }

  ob_start();
?>
  <div class="block block-insight" style="<?= esc_attr($styleBlock); ?>">
    <div class="container">
      <div class="row">
        <div class="col col-12 col-lg-5">
          <h2 class="block-insight__title" data-aos="fade-right">
          <?php echo wp_kses_post($title); ?>
          </h2>
          <p class="block-insight__description" data-aos="fade-right">
          <?php echo wp_kses_post($description); ?>
          </p>
          <div class="insight-tabs">
            <ul class="nav nav-tabs" id="insightTabs" role="tablist">
              <?php if (!empty($categories)): ?>
                <?php foreach ($categories as $index => $category): ?>
                  <li class="nav-item" role="presentation" data-aos="fade-right" data-aos-duration="400">
                    <button class="nav-link <?php echo $index === 0 ? 'active' : ''; ?>"
                      id="<?= Arr::get($category, 'slug'); ?>-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#<?= Arr::get($category, 'slug'); ?>-content"
                      type="button"
                      role="tab"
                      aria-controls="<?= Arr::get($category, 'slug'); ?>-content"
                      aria-selected="<?php echo $index === 0 ? 'true' : 'false'; ?>">
                      <?= Arr::get($category, 'label'); ?>
                    </button>
                  </li>
                <?php endforeach; ?>
              <?php endif; ?>
            </ul>
          </div>
        </div>
        <div class="col col-12 col-lg-7">
          <div class="insight-tabs">
            <div class="tab-content">
              <?php if (!empty($categories)): ?>
                <?php foreach ($categories as $index => $category): ?>
                  <div class="tab-pane fade <?php echo $index === 0 ? 'show active' : ''; ?>"
                    id="<?= Arr::get($category, 'slug'); ?>-content"
                    role="tabpanel"
                    aria-labelledby="<?= Arr::get($category, 'slug'); ?>-tab">
                    <div class="row">
                      <?php if (!empty($category['posts'])): ?>
                        <?php foreach ($category['posts'] as $post_index => $post): ?>
                          <div class="col-12 col-md-6">
                            <div class="insight-item" data-aos="fade-left" data-aos-duration="400" data-aos-delay="<?= $post_index * 100; ?>">
                              <div class="insight-item__image">
                                <?php
                                $thumbnail = get_the_post_thumbnail($post->ID, 'full');
                                if ($thumbnail) {
                                  echo $thumbnail;
                                } else {
                                  echo '<div class="placeholder-image">';
                                  echo '<i class="fa fa-image"></i>';
                                  echo '</div>';
                                }
                                ?>
                              </div>
                              <?php
                              $post_type = Arr::get($category, 'post_type', 'post');
                              if ($post_type === 'post') {
                                $post_tags = get_the_tags($post->ID);
                              } else {
                                $post_tags = wp_get_post_terms($post->ID, Arr::get($category, 'tag_type', 'post_tag'));
                              }
                              if ($post_tags):
                                $tags = array_map(function($tag) {
                                  return [
                                    'name' => $tag->name,
                                    'slug' => $tag->slug,
                                    'term_id' => $tag->term_id
                                  ];
                                }, $post_tags);

                                if (!empty($tags)): ?>
                                  <div class="insight-item__meta">
                                    <div class="post-tags">
                                      <?php foreach ($tags as $tag): ?>
                                        <span class="tag-item">
                                          <?php echo esc_html(Arr::get($tag, 'name')); ?>
                                        </span>
                                      <?php endforeach; ?>
                                    </div>
                                  </div>
                                <?php endif; ?>
                              <?php endif; ?>
                              <h3 class="insight-item__title">
                                <a href="<?= get_permalink($post->ID); ?>">
                                  <?= get_the_title($post->ID); ?>
                                </a>
                              </h3>
                            </div>
                          </div>
                        <?php endforeach; ?>
                      <?php endif; ?>
                    </div>
                  </div>
                <?php endforeach; ?>
              <?php endif; ?>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
}
