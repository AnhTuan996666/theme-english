<?php
  global $post;
  $class = Arr::get($args, 'class', '');
?>

<div class="item block-item-feature-sidebar <?= $class; ?>">
  <div class="wrap">
    <div class="img">
      <a href="<?= get_the_permalink(); ?>" title="<?= get_the_title(); ?>"><?= PostHelper::get_post_image(); ?></a>
    </div>
    <div class="text">
      <h3 class="ttl fs-body text-break text-truncate-2"><a href="<?= get_the_permalink(); ?>" title="<?= get_the_title(); ?>"><strong><?= get_the_title(); ?></strong></a></h3>
      <div class="meta">
        <div class="date fs-caption text-break"><span class="material-symbols-outlined">schedule</span> <?= get_the_date(); ?></div>
      </div>
    </div>
  </div>
</div>