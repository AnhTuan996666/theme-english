<?php
class class_add_field_image
{

  private $_key_name_image = '_meta_image_id';
  public function __construct()
  {
    $taxonomies = [
      'category',
      'post_tag',
      TAXONOMY_TAG_TECHNOLOGY,
      TAXONOMY_CATEGORY_TECHNOLOGY
    ];

    foreach ($taxonomies as $taxonomy) {
      add_action($taxonomy . '_add_form_fields', [$this, 'add_form'], 10, 2);
      add_action($taxonomy . '_edit_form_fields', [$this, 'edit_form'], 10, 2);
      add_action('edited_' . $taxonomy, [$this, 'save_edit'], 10, 2);
      add_action('created_' . $taxonomy, [$this, 'save_add'], 10, 2);
    }
  }

  public function add_form() {
    ob_start(); ?>
    <div class="form-field form-required term-name-wrap">
      <label><?= __('Image', 'vietis'); ?></label>
      <div class="block-term-field-image js-term-field-image">
        <div class="wrap">
          <div class="img"></div>
          <input name="term_field_image_id" class="input" type="hidden" value="" />
          <button type="button" class="btn-close" aria-label="Close"></button>
        </div>
      </div>
    </div>
    <?php echo ob_get_clean();
  }

  public function edit_form($term) {
    $image_id = get_term_meta($term->term_id, $this->_key_name_image, true);
    $image_url = wp_get_attachment_url($image_id);
    ob_start(); ?>
    <tr class="form-field">
			<th scope="row"><label><?= __('Image', 'vietis'); ?></label></th>
			<td>
        <div class="block-term-field-image js-term-field-image <?= $image_id ? 'active' : ''; ?>">
          <div class="wrap">
            <div class="img"><?= $image_url ? '<img src="'.$image_url.'" alt="" />' : ''; ?></div>
            <input name="term_field_image_id" class="input" type="hidden" value="<?= $image_id; ?>" />
            <button type="button" class="btn-close" aria-label="Close"></button>
          </div>
        </div>
      </td>
		</tr>
    <?php echo ob_get_clean();
  }

  public function save_add($term_id) {
    if (!isset($_POST['term_field_image_id'])) return;
    $image_id = sanitize_text_field(Arr::get($_POST, 'term_field_image_id', null));
    update_term_meta($term_id, $this->_key_name_image, $image_id);
  }

  public function save_edit($term_id) {
    $this->save_add($term_id);
  }
}

new class_add_field_image();