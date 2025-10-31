<?php

if (!defined('ABSPATH')) exit;

class api_contact_demo extends API_Base
{
  public function register_routes()
  {
    // API /wp-json/vietis/v1/register-contact-demo
    $this->add_route('/register-contact-demo', [
      'methods' => 'POST',
      'callback' => [$this, 'register_contact_demo'],
    ]);
  }

  public function register_contact_demo($request)
  {
    try {
      $params = $request->get_params();
      $this->_validate_form_contact_demo($params);
      $post_id = $this->_save_data_contact_demo($params);
      $this->message = ICON_SUCCESS . __('Your request has been successfully submitted! We will get back to you as soon as possible. Thank you!', 'vietis');
      $is_sent = $this->_send_mail_to_vietis_contact_demo($post_id, $params);
      if ($is_sent) $this->_send_mail_to_user_contact_demo($post_id, $params);
    } catch (Exception $e) {
      $this->status = 1;
      $this->message = $e->getMessage();
    }
    return $this->response();
  }

  private function _validate_form_contact_demo($params) {
    $this->validate_nonce($params, '_wpnonce');
    $this->validate_required($params, 'first_name', __('You have not entered your first name.', 'vietis'));
    $this->validate_input_format($params, 'first_name', 'name', __('Please enter text only for the name field.', 'vietis'));
    $this->validate_required($params, 'last_name', __('You have not entered your last name.', 'vietis'));
    $this->validate_input_format($params, 'last_name', 'name', __('Please enter text only for the name field.', 'vietis'));
    $this->validate_required($params, 'company', __('You have not entered your company name.', 'vietis'));
    $this->validate_input_format($params, 'company', 'alphanumeric', __('Please enter text or numbers for this field.', 'vietis'));
    $this->validate_required($params, 'job', __('You have not entered your job type.', 'vietis'));
    $this->validate_input_format($params, 'job', 'alphanumeric', __('Please enter text or numbers for this field.', 'vietis'));
    // $this->validate_required($params, 'industry', __('You have not entered your industry.', 'vietis'));
    $this->validate_required($params, 'product', __('You have not entered your product.', 'vietis'));

    $isCheck = $this->validate_required($params, 'email', __('You have not entered your email.', 'vietis'));
    if ($isCheck) $isCheck = $this->validate_email($params, 'email');
    if ($isCheck) $isCheck = $this->is_allowed_email($params, 'email');

    $this->validate_required($params, 'phone_country', __('You haven\'t selected a country calling code.', 'vietis'));
    $isCheck = $this->validate_required($params, 'phone', __('You have not entered your phone number.', 'vietis'));
    if ($isCheck) $this->validate_phone($params, 'phone');
    $this->validate_input_format($params, 'phone', 'phone', __('Please enter correct phone number.', 'vietis'));

    $this->validate_required($params, 'agree', __('You have not agreed to our terms.', 'vietis'));
    if ($this->errors) throw new Exception();
  }

  private function _save_data_contact_demo($params) {
    if (!$this->check()) return false;

    $insert = [
      'post_title' => sanitize_text_field(Arr::get($params, 'last_name', '') . '.' . Arr::get($params, 'first_name', '')),
      'post_type' => POST_TYPE_CONTACT_DEMO,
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
      'company' => Arr::get($params, 'company'),
      'job' => Arr::get($params, 'job'),
      'industry' => Arr::get($params, 'industry'),
      'product' => Arr::get($params, 'product'),
      'status' => STATUS_PENDING,
    ];

    foreach ($meta_data as $key => $value) {
      update_post_meta($post_id, $key, sanitize_text_field($value));
    }

    return $post_id;
  }

  private function _send_mail_to_vietis_contact_demo($post_id, $params) {
    if (!$this->check()) return false;
    $content = $this->_content_email_contact_demo($post_id, $params, true);
    $full_name = sanitize_text_field(Arr::get($params, 'last_name', '') . '.' . Arr::get($params, 'first_name', ''));
    $title = __('VIETIS RECEIVED A CONTACT REQUEST DEMO FROM ', 'vietis') . mb_strtoupper($full_name);
    $body = MailHelper::template_mail_contact_demo($title, $content);
    $subject = __('[REQUEST DEMO][EN] FROM', 'vietis') . ' ' . $full_name;
    $headers = [
      'Content-Type: text/html; charset=UTF-8',
      'From:' . sanitize_text_field(Arr::get($params, 'email', ''))
    ];
    $to = CommonHelper::get_mail_receives();
    return wp_mail($to, $subject, $body, $headers);
  }

  private function _send_mail_to_user_contact_demo($post_id, $params) {
    if (!$this->check()) return false;
    $contact_email = theme_options::get_theme_option('contactFinTech', 'email');
    $content = $this->_content_email_user_contact_demo($post_id, $params, false);
    $body = MailHelper::template_mail_contact_demo('', $content);
    $subject = __('REQUEST DEMO VIETIS PRODUCT', 'vietis');
    $headers = [
      'Content-Type: text/html; charset=UTF-8',
      'From:' . sanitize_text_field($contact_email)
    ];
    $to = Arr::get($params, 'email');
    return wp_mail($to, $subject, $body, $headers);
  }

  private function _content_email_user_contact_demo($post_id, $params, $admin) {
    if (!$this->check()) return false;

    if(Arr::get($params, 'product', '') === 'kaiva') {
      $link_demo = theme_options::get_theme_option('theme_general', 'kaiva');
    } else {
      $link_demo = theme_options::get_theme_option('theme_general', 'vcollab');
    }
    ob_start(); ?>

      <div style="background-color: #ffffff;">
        <h2 style="margin-bottom: 20px;"><?= __("Hi"); ?> <?= Arr::get($params, 'first_name', ''); ?>,</h2>
        <p style="margin-bottom: 15px;"><?= __("Thanks for requesting a demo of"); ?> <strong><?= Arr::get($params, 'product', ''); ?></strong></p>
        <p style="margin-bottom: 15px;"><?= __("We're thrilled to give you a closer look at how our AI-powered solution can support your business goals."); ?></p>
        <?php if(!empty($link_demo)): ?>
        <div style="margin-bottom: 10px; display: flex;">
          🔗 <span style="padding-left: 5px; margin-top: -2px;"><?= __("Start exploring your demo environment now:"); ?></span>
        </div>
        <div style="margin-bottom: 15px; display: flex;">
          👉 <span style="color: #0066cc; padding-left: 5px; margin-top: -2px;"><a href="<?= $link_demo; ?>"><?= __("Demo Link"); ?></a></span>
        </div>
        <?php endif; ?>
        <p style="margin-bottom: 25px;"><?= __("The platform is ready for you to explore at your own pace."); ?></p>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin-bottom: 25px;">
          <h3 style="margin-top: 0; display: flex;">🔍 <span style="padding-left: 5px; margin-top: -2px;"><?= __("What You'll Find Inside:"); ?></span></h3>
          <ul style="margin: 0; padding-left: 20px;">
            <li style="margin-bottom: 10px;"><?= __("Key features tailored to your role"); ?></li>
            <li style="margin-bottom: 10px;"><?= __("Real-world use cases by industry"); ?></li>
            <li style="margin-bottom: 10px;"><?= __("Interactive AI tools and sample data"); ?></li>
          </ul>
        </div>
        <p style="margin-bottom: 15px;"><?= __("If you need assistance, feel free to email us at "); ?> <a href="mailto:sales@vietis.ai">sales@vietis.ai</a> <?= __(" or just reply to this message."); ?></p>
        <p style="margin-bottom: 15px;"><?= __("Enjoy your demo!"); ?></p>
        <p style="margin-bottom: 15px;"><?= __("Best regards,"); ?></p>
        <div style="margin-top: 30px;">
          <p style="margin-bottom: 5px;"><?= __("VietIS Team"); ?></p>
          <div style="margin-bottom: 5px; display: flex;">📧 <a href="mailto:sales@vietis.com.vn" style="color: #0066cc; text-decoration: none; padding-left: 5px; margin-top: -2px;">sales@vietis.com.vn</a></div>
          <div style="margin-bottom: 5px; display: flex;">🌐 <a href="http://www.vietis.com.vn" style="color: #0066cc; text-decoration: none; padding-left: 5px; margin-top: -2px;">www.vietis.com.vn</a></div>
        </div>
      </div>
    <?php
    return ob_get_clean();
  }

  private function _content_email_contact_demo($post_id, $params, $admin) {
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
          <td style="width: 40%;"><?= __('Comapny name', 'vietis'); ?></td>
          <td><?= Arr::get($params, 'company', ''); ?></td>
        </tr>
        <tr style="color: #000;">
          <td style="width: 40%;"><?= __('Job type', 'vietis'); ?></td>
          <td><?= Arr::get($params, 'job', ''); ?></td>
        </tr>
        <tr style="color: #000;">
          <td style="width: 40%;"><?= __('Industry', 'vietis'); ?></td>
          <td><?= Arr::get($params, 'industry', ''); ?></td>
        </tr>
        <tr style="color: #000;">
          <td style="width: 40%;"><?= __('Products', 'vietis'); ?></td>
          <td><?= Arr::get($params, 'product', ''); ?></td>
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
  $api = new api_contact_demo();
  $api->register_routes();
});
