<?php
$query = Arr::get($args, 'query', null);
if (!$query) {
  global $wp_query;
  $query = $wp_query;
}
?>
<?php if ($query->found_posts > 0) : ?>
  <div class="block-pagination"><?= CommonHelper::paginate($query); ?></div>
<?php endif; ?>