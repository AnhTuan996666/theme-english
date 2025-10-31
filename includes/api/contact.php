<?php

if (!defined('ABSPATH')) exit;

class api_contact extends API_Base
{
  public function register_routes()
  {
    // API /wp-json/vietis/v1/register-contact
    $this->add_route('/register-contact', [
      'methods' => 'POST',
      'callback' => [$this, 'register_contact'],
    ]);
  }

  public function register_contact($request)
  {
    try {
      $params = $request->get_params();
      $this->_validate_form_contact($params);
      $post_id = $this->_save_data_contact($params);
      $this->message = ICON_SUCCESS . __('Your request has been successfully submitted! We will get back to you as soon as possible. Thank you!', 'vietis');
      $is_sent = $this->_send_mail_to_vietis_contact($post_id, $params);
      if ($is_sent) $this->_send_mail_to_user_contact($post_id, $params);
    } catch (Exception $e) {
      $this->status = 1;
      $this->message = $e->getMessage();
    }
    return $this->response();
  }

  private function _validate_form_contact($params) {
    $this->validate_nonce($params, '_wpnonce');
    $this->validate_required($params, 'first_name', __('You have not entered your first name.', 'vietis'));
    $this->validate_input_format($params, 'first_name', 'name', __('Please enter text only for the name field.', 'vietis'));
    $this->validate_required($params, 'last_name', __('You have not entered your last name.', 'vietis'));
    $this->validate_input_format($params, 'last_name', 'name', __('Please enter text only for the name field.', 'vietis'));
    
    $isCheck = $this->validate_required($params, 'email', __('You have not entered your email.', 'vietis'));
    if ($isCheck) $isCheck = $this->validate_email($params, 'email');
    if ($isCheck) $isCheck = $this->is_allowed_email($params, 'email');

    $this->validate_required($params, 'phone_country', __('You haven\'t selected a country calling code.', 'vietis'));
    $isCheck = $this->validate_required($params, 'phone', __('You have not entered your phone number.', 'vietis'));
    if ($isCheck) $this->validate_phone($params, 'phone');
    $this->validate_input_format($params, 'phone', 'phone', __('Please enter correct phone number.', 'vietis'));
    // $this->validate_required($params, 'message', __('You have not entered your message.', 'vietis'));
    $this->validate_input_format($params, 'message', 'fulltext', __('You have not entered your message.', 'vietis'));
    $this->validate_required($params, 'agree', __('You have not agreed to our terms.', 'vietis'));
    if ($this->errors) throw new Exception();
  }

  private function _save_data_contact($params) {
    if (!$this->check()) return false;

    $insert = [
      'post_title' => sanitize_text_field(Arr::get($params, 'last_name', '') . '.' . Arr::get($params, 'first_name', '')),
      'post_type' => POST_TYPE_CONTACT,
      'post_status' => 'publish',
    ];

    $post_id = wp_insert_post($insert);

    if (!$post_id) {
      throw new Exception(ICON_STOP . __('An error occurred while sending the contact information. Please try again later!', 'vietis'));
    }

    $meta_data = [
      'email' => Arr::get($params, 'email'),
      'phone_country' => Arr::get($params, 'phone_country'),
      'phone' => Arr::get($params, 'phone'),
      'message' => Arr::get($params, 'message'),
      'status' => STATUS_PENDING,
    ];

    foreach ($meta_data as $key => $value) {
      update_post_meta($post_id, $key, sanitize_text_field($value));
    }

    return $post_id;
  }

  private function _send_mail_to_vietis_contact($post_id, $params) {
    if (!$this->check()) return false;
    $content = $this->_content_email_contact($post_id, $params, true);
    $full_name = sanitize_text_field(Arr::get($params, 'last_name', '') . '.' . Arr::get($params, 'first_name', ''));
    $title = __('VIETIS RECEIVED A CONTACT REQUEST FROM ', 'vietis') . mb_strtoupper($full_name);
    $body = MailHelper::template_mail_contact($title, $content);
    $subject = __('[CONTACT][EN] FROM', 'vietis') . ' ' . $full_name;
    $headers = [
      'Content-Type: text/html; charset=UTF-8',
      'From:' . sanitize_text_field(Arr::get($params, 'email', ''))
    ];
    $to = CommonHelper::get_mail_receives();
    return wp_mail($to, $subject, $body, $headers);
  }

  private function _send_mail_to_user_contact($post_id, $params) {
    if (!$this->check()) return false;
    $contact_email = theme_options::get_theme_option('contactFinTech', 'email');
    $content = $this->_content_email_contact($post_id, $params, false);
    $title = __('THANK YOU FOR SENDING CONTACT INFORMATION TO VIETIS', 'vietis');
    $body = MailHelper::template_mail_contact($title, $content);
    $subject = __('REQUEST TO CONTACT VIETIS', 'vietis');
    $headers = [
      'Content-Type: text/html; charset=UTF-8',
      'From:' . sanitize_text_field($contact_email)
    ];
    $to = Arr::get($params, 'email');
    return wp_mail($to, $subject, $body, $headers);
  }

  private function _content_email_contact($post_id, $params, $admin) {
    if (!$this->check()) return false;
    ob_start(); ?>
    <h3 style="color: #000; text-transform: uppercase;">
      <?= __('Contact Info', 'vietis'); ?>
      <span style="height: 8px; display: block; width: 40px;border-radius: 4px; background: #ffe000; margin: 10px 0 0;"></span>
    </h3>
    <div>
      <table style="width: 100%; color: #000;">
        <tr style="color: #000;">
          <td style="width: 40%;"><?= __('First Name', 'vietis'); ?></td>
          <td><?= Arr::get($params, 'first_name', ''); ?></td>
        </tr>
        <tr style="color: #000;">
          <td style="width: 40%;"><?= __('Last Name', 'vietis'); ?></td>
          <td><?= Arr::get($params, 'last_name', ''); ?></td>
        </tr>
        <tr style="color: #000;">
          <td style="width: 40%;"><?= __('Email', 'vietis'); ?></td>
          <td><?= Arr::get($params, 'email', ''); ?></td>
        </tr>
        <tr style="color: #000;">
          <td style="width: 40%;"><?= __('Phone', 'vietis'); ?></td>
          <td><?= Arr::get($params, 'phone_country', '') . '-' . Arr::get($params, 'phone', ''); ?></td>
        </tr>
        <tr style="color: #000;">
          <td style="width: 40%;"><?= __('Message', 'vietis'); ?></td>
          <td><?= Arr::get($params, 'message', ''); ?></td>
        </tr>
        <?php if($admin): ?>
        <tr style="color: #000;">
          <td style="width: 40%;"><?= __('URL ADMIN', 'vietis'); ?></td>
          <td><?= get_edit_post_link($post_id); ?></td>
        </tr>
        <?php endif; ?>
      </table>
    </div>
    <?php
    return ob_get_clean();
  }
}

add_action('rest_api_init', function () {
  $api = new api_contact();
  $api->register_routes();
});
