<?php
  global $post;
  $class = Arr::get($args, 'class', '');
?>

<div class="item <?= $class; ?>">
    <div class="img-wrap">
      <a href="<?= get_the_permalink(); ?>" title="<?= get_the_title(); ?>"><?= PostHelper::get_post_image(); ?>
        <p class="date"><?= __("Date done", "vietis") ?>:
          <?php
            $date_meta = get_post_meta(get_the_ID(), 'date_done', true);
            $date = !empty($date_meta) ? $date_meta : get_the_date(DATE_FORMAT_WORKS);
            $date_done = date("m/Y", strtotime($date));
            echo $date_done;
          ?>
        </p>
      </a>
    </div>
    <div class="wrap">
      <h3 class="ttl fs-5 text-break text-truncate-2"><a href="<?= get_the_permalink(); ?>" title="<?= get_the_title(); ?>"><?= get_the_title(); ?></a></h3>
      <ul class="tags">
        <?php 
          $categories = get_the_terms($post->ID, TAXONOMY_CATEGORY_CASE_STUDY); 
          if ($categories): 
            foreach ($categories as $item): ?>
              <li class="tags-item"><?= $item->name ?></li>
            <?php endforeach; 
          endif; 
        ?>
      </ul>
    </div>
</div>