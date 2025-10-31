<?php

if (!defined('ABSPATH')) exit;

// Refer Request: https://developer.wordpress.org/reference/classes/wp_rest_request/
class api_post extends API_Base
{
  public function register_routes() {
    // API /wp-json/vietis/v1/get-list-categories
    $this->add_route('/get-list-categories', [
      'methods' => 'POST',
      'callback' => [$this, 'get_list_categories']
    ]);
  }

  public function get_list_categories($request)
  {
    $params = $request->get_params();
    
    $args = [
      'hide_empty' => 0,
      'orderby' => 'name',
      'order' => 'ASC',
    ];

    $lang = Arr::get($params, 'lang');
    if ($lang) {
      $args['lang'] = $lang;
    }

    $categories = get_categories($args);

    if ($categories) {
      foreach ($categories as $category) {
        $label = '';
        if (function_exists('pll_get_term_language')) {
          $label = ' ('. strtoupper(pll_get_term_language($category->term_id)) .')';
        }

        $this->data[] = [
          'value' => $category->term_id,
          'label' => $category->name . $label,
        ];
      }
    }

    return $this->response();
  }
}

add_action('rest_api_init', function() {
  $api = new api_post();
  $api->register_routes();
});