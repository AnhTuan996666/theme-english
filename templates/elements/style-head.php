<?php
$colors = theme_options::get_theme_options('color');
$css = [];
if(!is_array($colors)) return;

foreach ($colors as $key => $color) {
  $css[] = <<<CSS
--{$key}: {$color};
CSS;
}
?>
<style>
  :root {
    <?= implode("\n", $css); ?>
  }
</style>
