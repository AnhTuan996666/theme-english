<?php
  global $post;
  $class = Arr::get($args, 'class', '');
?>

<div class="item block-item-default <?= $class; ?>">
  <div class="wrap">
    <div class="img">
      <a href="<?= get_the_permalink(); ?>" title="<?= get_the_title(); ?>"><?= PostHelper::get_post_image(); ?></a>
      <div class="category">
        <div class="wrap-category"><?= PostHelper::get_category_primary(null, TAXONOMY_CATEGORY_TECHNOLOGY, 2); ?></div>
      </div>
    </div>
    <div class="text">
      <div class="meta">
        <div class="date fs-caption"><span class="material-symbols-outlined">schedule</span> <?= get_the_date(); ?></div>
        <div class="more fs-caption">
          <a href="<?= get_the_permalink(); ?>">
            <?= __('View More', 'vietis'); ?> <span class="icon material-symbols-outlined">trending_flat</span>
          </a>
        </div>
      </div>
      <h3 class="title fs-5 text-break text-truncate-2"><a href="<?= get_the_permalink(); ?>" title="<?= get_the_title(); ?>"><?= get_the_title(); ?></a></h3>
      <div class="excerpt text-break fs-caption text-truncate-3"><?= get_the_excerpt(); ?></div>
    </div>
  </div>
</div>