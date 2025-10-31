<?php $keyword = filter_input(INPUT_GET, 'keyword'); ?>
<div class="block block-form-search">
  <div class="container">
    <form class="form" data-aos="fade-right" data-aos-duration="800" method="GET">
      <?php FormHelper::nonce_field(NONCE); ?>
      <input type="text" value="<?= esc_attr($keyword); ?>" name="keyword" placeholder="<?= esc_attr(__("Enter search keyword", 'vietis')); ?>" class="fs-body js-typing-effect">
      <button type="submit"><span class="material-symbols-outlined">east</span></button>
    </form>
  </div>
</div>