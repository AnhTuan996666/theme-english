<?php

if (!defined('ABSPATH')) exit;

abstract class API_Base
{
  const API_NAMESPACE = 'vietis/v1';

  public $status = 200;
  public $data = [];
  public $errors = [];
  public $code = '';
  public $message = '';

  abstract public function register_routes();

  public function add_route($route, $args = [], $override = false)
  {
    $args_default = [
      'permission_callback' => [$this, 'permission'],
    ];
    register_rest_route(self::API_NAMESPACE, $route, array_merge($args_default, $args), $override);
  }

  public function response()
  {
    $data = [
      'status' => $this->status,
      'data' => $this->data,
      'message' => $this->message,
      'errors' => $this->errors,
    ];

    return new WP_REST_Response($data, $this->status);
  }

  public function check()
  {
    return $this->status == 200 || $this->status == 204;
  }

  public function error($code, $message = null, $param = null)
  {
    $this->code = $code;
    switch ($code) {
      case 'missing_parameter':
        $this->status = 400;
        $this->message = $message ? $message : sprintf(__("The parameter %s is required.", 'vietis'), $param);
        break;
      case 'invalid_parameter':
        $this->status = 400;
        $this->message = $message ? $message : sprintf(__("The parameter %s is invalid.", 'vietis'), $param);
        break;
      case 'unauthorized':
        $this->status = 401;
        $this->message = $message ? $message : __("You are not authorized to access this resource.", 'vietis');
        break;
      default:
        $this->status = 500;
        $this->message = __("Internal Server Error", 'vietis');
        break;
    }

    restore_current_locale();
    return $this->response();
  }

  public function permission()
  {
    return true;
  }

  public function validate_nonce($params, $name, $message = null)
  {
    if (!$this->check()) return false;
    $value = trim(Arr::get($params, $name));
    if (!$value || !wp_verify_nonce($value, NONCE)) {
      $this->errors[$name] = ($message ??  __('Security Error: Invalid Nonce!', 'vietis'));
      // throw new Exception($message ??  ICON_STOP . __('Security Error: Invalid Nonce!', 'vietis'));
      return false;
    }
    return true;
  }

  public function validate_required($params, $name, $message = null)
  {
    if (!$this->check()) return false;
    $value = trim(Arr::get($params, $name));
    if (!$value) {
      $this->errors[$name] = ($message ??  __('Please enter value', 'vietis'));
      // $this->data['focus'] = $name;
      // throw new Exception($message ??  ICON_STOP . __('Please enter value', 'vietis'));
      return false;
    }
    return true;
  }

  public function validate_email($params, $name, $message = null)
  {
    if (!$this->check()) return false;
    $value = trim(Arr::get($params, $name));
    if (!is_email($value)) {
      $this->errors[$name] = ($message ??  __('Invalid email address.', 'vietis'));
      // $this->data['focus'] = $name;
      // throw new Exception($message ??  ICON_STOP . __('Invalid email address.', 'vietis'));
      return false;
    }
    return true;
  }

  public function is_allowed_email($params, $name, $message = null)
  {
    if (!$this->check()) return false;
    $free_email_providers = [
      'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com',
      'icloud.com', 'aol.com', 'zoho.com', 'protonmail.com',
      'gmx.com', 'mail.com', 'yandex.com'
    ];
    $email = trim(Arr::get($params, $name));
    $email_parts = explode('@', $email);
    if (count($email_parts) !== 2) {
      $this->errors[$name] = ($message ??  __('Invalid email address.', 'vietis'));
      return false;
    }

    $domain = strtolower(trim($email_parts[1]));

    if (in_array($domain, $free_email_providers)) {
      $this->errors[$name] = ($message ??  __('Your email domain is not accepted.', 'vietis'));
      return false;
    }

    return true;
  }

  public function validate_phone($params, $name, $message = null)
  {
    if (!$this->check()) return false;
    $value = trim(Arr::get($params, $name));
    // Loại bỏ dấu cách và dấu gạch ngang trước khi kiểm tra
    $phone = preg_replace('/[\s\-\.\(\)]/', '', $value);
    // Kiểm tra mã quốc gia hợp lệ (không bắt đầu bằng 0, từ 1-3 chữ số). Kiểm tra phần số điện thoại chính (từ 7-15 chữ số, theo chuẩn E.164)
    if (!preg_match('/^\+?[1-9]\d{0,2}?[1-9]\d{6,14}$/', $phone)) {
      $this->errors[$name] = ($message ??  __('Invalid phone number', 'vietis'));
      // $this->data['focus'] = $name;
      // throw new Exception($message ??  ICON_STOP . __('Invalid phone number', 'vietis'));
      return false;
    }
    return true;
  }

  public function validate_input_format($params, $name, $type, $message = null)
  {
      if (!$this->check()) return false;
  
      $value = trim(Arr::get($params, $name, ''));

      $patterns = [
          'name' => '/^[A-Za-zÀ-Ỹà-ỹ\s]+$/u',
          'phone' => '/^\d+$/',
          'email' => '/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/', // Cải tiến regex email
          'alphanumeric' => '/^[a-zA-Z0-9\s]+$/u', // Chũ or số
          'fulltext' => '/^.+$/s', // Full ký tự
      ];
  
      if (!isset($patterns[$type]) || !preg_match($patterns[$type], $value)) {
          $this->errors[$name] = $message ?? __('Giá trị nhập vào không hợp lệ.', 'vietis');
          return false;
      }
  
      return true;
  }
}

require PATH_HOST . '/includes/api/contact.php';
require PATH_HOST . '/includes/api/post.php';
require PATH_HOST . '/includes/api/contact-demo.php';

