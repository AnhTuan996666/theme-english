<?php
  $placeholder = Arr::get($args, 'placeholder', []);
  $label = Arr::get($args, 'label', []);
  $code = rand(0000, 9999);
?>

<form action="javascript:void(0)" method="POST" class="js-form-contact">
  <?php FormHelper::nonce_field(NONCE); ?>
  <div class="row">
    <div class="col-6" data-aos="fade-down" data-aos-duration="400">
      <div class="mb-3">
        <label class="form-label"><?= Arr::get($label, 'first_name'); ?> <span class="required">*</span></label>
        <input type="text" class="form-control" name="first_name" placeholder="<?= esc_attr(Arr::get($placeholder, 'first_name')); ?>" required />
        <div class="invalid-feedback fs-body" data-invalid="first_name"></div>
      </div>
    </div>
    <div class="col-6" data-aos="fade-down" data-aos-duration="500">
      <div class="mb-3">
        <label class="form-label"><?= Arr::get($label, 'last_name'); ?> <span class="required">*</span></label>
        <input type="text" class="form-control" name="last_name" placeholder="<?= esc_attr(Arr::get($placeholder, 'last_name')); ?>" required />
        <div class="invalid-feedback fs-body" data-invalid="last_name"></div>
      </div>
    </div>
  </div>
  <div class="mb-3" data-aos="fade-down" data-aos-duration="400">
    <label class="form-label"><?= Arr::get($label, 'email'); ?> <span class="required">*</span></label>
    <input type="text" class="form-control" name="email" placeholder="<?= esc_attr(Arr::get($placeholder, 'email')); ?>" required />
    <div class="invalid-feedback fs-body" data-invalid="email"></div>
  </div>
  <div class="mb-3" data-aos="fade-down" data-aos-duration="400">
    <label class="form-label"><?= Arr::get($label, 'phone'); ?> <span class="required">*</span></label>
    <div class="input-group countries">
      <?= FormHelper::get_dropdown_countries(); ?>
      <input type="tel" class="form-control" name="phone" placeholder="<?= esc_attr(Arr::get($placeholder, 'phone')); ?>" required style="border-top-right-radius: var(--bs-border-radius); border-bottom-right-radius: var(--bs-border-radius);" />
      <div class="invalid-feedback fs-body" data-invalid="phone_country"></div>
      <div class="invalid-feedback fs-body" data-invalid="phone"></div>
    </div>
  </div>
  <div class="mb-3" data-aos="fade-down" data-aos-duration="400">
    <label class="form-label"><?= Arr::get($label, 'message'); ?> <span class="required">*</span></label>
    <textarea class="form-control" name="message" rows="4" placeholder="<?= esc_attr(Arr::get($placeholder, 'message')); ?>" required></textarea>
    <div class="invalid-feedback fs-body" data-invalid="message"></div>
  </div>
  <div class="mb-3" data-aos="fade-down" data-aos-duration="400">
    <div class="form-check">
      <input type="hidden" name="agree" value="">
      <input class="form-check-input" type="checkbox" name="agree" id="agree-<?= $code; ?>" required>
      <label class="form-check-label" for="agree-<?= $code; ?>"><?= Arr::get($label, 'agree'); ?></label>
    </div>
  </div>
  <div class="button" data-aos="fade-down" data-aos-duration="400">
    <button type="submit" class="btn btn-danger js-button" disabled><?= Arr::get($label, 'button'); ?></button>
  </div>
</form>
