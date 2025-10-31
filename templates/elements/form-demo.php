<?php
  $placeholder = Arr::get($args, 'placeholder',);
  $label = Arr::get($args, 'label', []);
  $industries = Arr::get($args, 'industries', []);
  $products = Arr::get($args, 'products', []);
  $code = rand(0000, 9999);
?>

<div class="block block-banner-demo">
  <div class="wrap-bg">
  <?php foreach($products as $key => $product): ?>
    <img id="banner-<?= strtolower(Arr::get($product, 'label')); ?>" src="<?= Arr::get($product, 'img'); ?>" alt="<?= Arr::get($product, 'label'); ?>" style="display: <?= $key ? 'none' : 'block'; ?>">
  <?php endforeach; ?>
  </div>
  <div class="container">
    <div class="wrap">
      <h1 class="modal-title text-center text-uppercase font-weight-bold fs-1"><?= __('Get In Touch', 'vietis') ?></h1>
    </div>
  </div>
</div>
<div class="message">
  <form action="javascript:void(0)" method="POST" class="form-demo js-form-demo">
    <?php FormHelper::nonce_field(NONCE); ?>
    <div class="mb-4 list-product-check">
      <label class="form-label mb-3"><?= __('Select product to run demo:', 'vietis') ?></label>
      <div class="d-flex justify-content-center justify-content-md-start gap-2 flex-wrap">
        <?php foreach($products as $key => $product): ?>
          <div class="group-checkbox">
            <div class="form-check">
              <input class="js-check-product form-check-input position-absolute" style="opacity: 0; left: -10000px" type="radio" value="<?= Arr::get($product, 'value'); ?>" id="product-<?= Arr::get($product, 'value'); ?>-<?= $code; ?>" name="product" <?= $key === 0 ? 'checked' : ''; ?>>
              <label class="form-check-label box-img border-1 d-flex justify-content-center align-items-center shadow p-3 bg-body-tertiary rounded" for="product-<?= Arr::get($product, 'value'); ?>-<?= $code; ?>">
                <img src="<?= Arr::get($product, 'logo'); ?>" alt="<?= Arr::get($product, 'label'); ?>">
              </label>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
    <div class="row">
      <div class="col-sm-6">
        <div class="mb-3">
          <label class="form-label"><?= Arr::get($label, 'first_name'); ?> <span class="required">*</span></label>
          <input type="text" class="form-control" name="first_name" placeholder="<?= esc_attr(Arr::get($placeholder, 'first_name')); ?>" required>
          <div class="invalid-feedback fs-body" data-invalid="first_name"></div>
        </div>
      </div>
      <div class="col-sm-6">
        <div class="mb-3">
          <label class="form-label"><?= Arr::get($label, 'last_name'); ?> <span class="required">*</span></label>
          <input type="text" class="form-control" name="last_name" placeholder="<?= esc_attr(Arr::get($placeholder, 'last_name')); ?>" required>
          <div class="invalid-feedback fs-body" data-invalid="last_name"></div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="col-sm-6">
        <div class="mb-3">
          <label class="form-label"><?= Arr::get($label, 'email'); ?> <span class="required">*</span></label>
          <input type="email" class="form-control" name="email" placeholder="<?= esc_attr(Arr::get($placeholder, 'email')); ?>" required>
          <div class="invalid-feedback fs-body" data-invalid="email"></div>
        </div>
      </div>
      <div class="col-sm-6">
        <div class="mb-3">
          <label class="form-label"><?= Arr::get($label, 'phone'); ?> <span class="required">*</span></label>
          <div class="input-group countries">
            <?= FormHelper::get_dropdown_countries(['class' => "form-select-demo", 'class_js' => 'js-select-country-modal']); ?>
            <input type="tel" class="form-control" name="phone" placeholder="<?= esc_attr(Arr::get($placeholder, 'phone')); ?>" required style="border-top-right-radius: var(--bs-border-radius); border-bottom-right-radius: var(--bs-border-radius);">
            <div class="invalid-feedback fs-body" data-invalid="phone_country"></div>
            <div class="invalid-feedback fs-body" data-invalid="phone"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="col-sm-6">
        <div class="mb-3">
          <label class="form-label"><?= Arr::get($label, 'company'); ?> <span class="required">*</span></label>
          <input type="text" class="form-control" name="company" placeholder="<?= esc_attr(Arr::get($placeholder, 'company')); ?>" required>
          <div class="invalid-feedback fs-body" data-invalid="company"></div>
        </div>
      </div>
      <div class="col-sm-6">
        <div class="mb-3">
          <label class="form-label"><?= Arr::get($label, 'job'); ?> <span class="required">*</span></label>
          <input type="text" class="form-control" name="job" placeholder="<?= esc_attr(Arr::get($placeholder, 'job')); ?>" required>
          <div class="invalid-feedback fs-body" data-invalid="job"></div>
        </div>
      </div>
    </div>

    <div class="mb-3">
      <label class="form-label"><?= Arr::get($label, 'industry'); ?></label>
      <select name="industry" class="form-select">
        <option selected disabled value=""><?= __("Open this select menu", "vietis") ?></option>
        <?php foreach($industries as $key => $value): ?>
          <option value="<?= Arr::get($value, 'value'); ?>"><?= Arr::get($value, 'label'); ?></option>
        <?php endforeach; ?>
      </select>
    </div>
    <div class="mb-3">
      <div class="form-check">
        <input type="hidden" name="agree" value="">
        <input class="form-check-input" type="checkbox" name="agree" id="agree-<?= $code; ?>">
        <label class="form-check-label" for="agree-<?= $code; ?>"><?= Arr::get($label, 'agree'); ?></label>
      </div>
    </div>
    <div class="button d-flex justify-content-center pt-3 mb-3">
      <button type="submit" class="btn btn-danger js-button-send-demo" disabled><?= Arr::get($label, 'button'); ?></button>
    </div>
  </form>
</div>
