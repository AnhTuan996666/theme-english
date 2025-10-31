<?php

class FormHelper
{
  public static function input($name, $value = '', $argv = [])
  {
    if (!$name) return;
    $type = (string) Arr::get($argv, 'type', 'text');
    $class = (string) Arr::get($argv, 'class', 'form-control');
    $placeholder = (string) Arr::get($argv, 'placeholder', '');
    $maxlength = (string) Arr::get($argv, 'maxlength', '');
    $required = (bool) Arr::get($argv, 'required', false);
    $readonly = (bool) Arr::get($argv, 'readonly', false);
    $disabled = (bool) Arr::get($argv, 'disabled', false);
    $required = $required ? 'required' : '';
    $readonly = $readonly ? 'readonly' : '';
    $disabled = $disabled ? 'disabled' : '';
    $class = $class ? 'class="' . 'form-control' . ' ' .  esc_attr($class) . '"' : '';
    $placeholder = $placeholder ? 'placeholder="' . esc_attr($placeholder) . '"' : '';
    $maxlength = $maxlength ? 'maxlength="' . esc_attr($maxlength) . '"' : '';
    $value = $value ? 'value="' . esc_attr($value) . '"' : '';
    return '<input type="' . $type . '" name="' . esc_attr($name) . '"  ' . $value . ' ' . $class . ' ' . $placeholder . ' ' . $maxlength . ' '  . $required . ' ' . $readonly . ' ' . $disabled . '/>';
  }

  public static function textarea($name, $value = '', $argv = [])
  {
    if (!$name) return;
    $class = (string) Arr::get($argv, 'class', 'form-control');
    $placeholder = (string) Arr::get($argv, 'placeholder', '');
    $maxlength = (string) Arr::get($argv, 'maxlength', '');
    $rows = (string) Arr::get($argv, 'rows', '3');
    $required = (bool) Arr::get($argv, 'required', false);
    $readonly = (bool) Arr::get($argv, 'readonly', false);
    $disabled = (bool) Arr::get($argv, 'disabled', false);
    $required = $required ? 'required' : '';
    $readonly = $readonly ? 'readonly' : '';
    $disabled = $disabled ? 'disabled' : '';
    $class = $class ? 'class="' . 'form-control' . ' ' .  esc_attr($class) . '"' : '';
    $placeholder = $placeholder ? 'placeholder="' . esc_attr($placeholder) . '"' : '';
    $maxlength = $maxlength ? 'maxlength="' . esc_attr($maxlength) . '"' : '';
    $rows = $rows ? 'rows="' . esc_attr($rows) . '"' : '';
    return '<textarea name="' . esc_attr($name) . '" ' . $class . ' ' . $placeholder . ' ' . $maxlength . ' ' . $rows . ' ' . $required . ' ' . $readonly . ' ' . $disabled . '>' . esc_attr($value) . '</textarea>';
  }

  public static function select($name, $items = [], $value = '', $option = '', $argv = [])
  {
    if (!$name) return;
    $class = (string) Arr::get($argv, 'class', 'form-select');
    $required = (bool) Arr::get($argv, 'required', false);
    $readonly = (bool) Arr::get($argv, 'readonly', false);
    $disabled = (bool) Arr::get($argv, 'disabled', false);
    $required = $required ? 'required' : '';
    $readonly = $readonly ? 'readonly' : '';
    $disabled = $disabled ? 'disabled' : '';
    $class = $class ? 'class="' . esc_attr($class) . '"' : '';
    $option = $option ? '' . esc_attr($option) . '' : __('Select option', 'vietis');
    ob_start(); ?>
    <select name="<?= esc_attr($name); ?>" <?= $class . ' ' . $required . ' ' . $readonly . ' ' . $disabled; ?>>
      <option value="" class="option" disabled><?= $option ?></option>
      <?php foreach ((array)$items as $key => $label) : ?>
        <option value="<?= esc_attr($key); ?>" <?php selected($key, $value); ?>><?= esc_attr($label); ?></option>
      <?php endforeach; ?>
    </select>
<?php
    $html = ob_get_clean();
    return $html;
  }

  public static function label($label, $argv = [])
  {
    if (!$label) return;
    $id = Arr::get($argv, 'id', '');
    $class = (string) Arr::get($argv, 'class', 'form-label');
    $required = Arr::get($argv, 'required', false);
    $required_text = $required ? ' <span class="required">*</span>' : '';
    return '<label for="' . esc_attr($id) . '" class="' . esc_attr($class) . '">' . esc_attr($label) . $required_text . '</label>';
  }

  public static function get_dropdown_countries($args = []) {
    $countries = DataHelper::get_list_phone_countries();
    $name = Arr::get($args, 'name', 'phone_country');
    $class = Arr::get($args, 'class', '');
    $width = Arr::get($args, 'width', '119px');
    $required = Arr::get($args, 'required', '');
    $classJS = Arr::get($args, 'class_js', 'js-select-country');

    if (!$countries) return '';

    $html = '<select class="form-select ' . esc_attr($classJS) . ' ' . esc_attr($class) . '" data-width="' . esc_attr($width) . '" name="' . esc_attr($name) . '" ' . ($required ? ' required ' : '') . '>';
    $html .= '<option value="">'.__("Choose", 'vietis').'</option>';
    foreach ($countries as $key => $country) {
      $html .= '<option value="'. Arr::get($country, 'code') .'" data-flag="'. Arr::get($country, 'flag') .'" data-lang="'. Arr::get($country, 'language') .'">'. Arr::get($country, 'name').' (' . Arr::get($country, 'code') . ')</option>';
    }
    $html .= '</select>';
    return $html;
  }

  public static function nonce_field( $action = -1, $name = '_wpnonce', $referer = true, $display = true ) {
    $name = esc_attr( $name );
    $nonce_field = '<input type="hidden" name="' . $name . '" value="' . wp_create_nonce( $action ) . '" />';
    if ( $referer ) $nonce_field .= wp_referer_field(false);
    if ( $display ) echo $nonce_field;
    return $nonce_field;
  }
}
