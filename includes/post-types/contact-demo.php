<?php

class class_register_post_type_contact_demo
{
  public function __construct()
  {
    add_action('init', [$this, 'register'], 0);
    add_action('enter_title_here', [$this, 'change_contact_demo_default_title']);
    add_action('add_meta_boxes', [$this, 'add_metabox_contact_demo'], 10, 2);
    add_action('save_post', [$this, 'save_metabox_contact_demo']);
    add_filter('manage_' . POST_TYPE_CONTACT_DEMO . '_posts_columns', [$this, 'posts_columns']);
    add_action('manage_' . POST_TYPE_CONTACT_DEMO . '_posts_custom_column', [$this, 'posts_custom_column'], 10, 2);
  }

  public function register()
  {
    $labels = [
      'name'                  => _x('Contact Demo', 'Post Type General Name', 'vietis'),
      'singular_name'         => _x('Contact Demo', 'Post Type Singular Name', 'vietis'),
      'menu_name'             => __('Contact Demo', 'vietis'),
      'name_admin_bar'        => __('Contact Demo', 'vietis'),
      'archives'              => __('Item Archives', 'vietis'),
      'attributes'            => __('Item Attributes', 'vietis'),
      'parent_item_colon'     => __('Parent Item:', 'vietis'),
      'all_items'             => __('All Items', 'vietis'),
      'add_new_item'          => __('Add New Item', 'vietis'),
      'add_new'               => __('Add New', 'vietis'),
      'new_item'              => __('New Item', 'vietis'),
      'edit_item'             => __('Edit Item', 'vietis'),
      'update_item'           => __('Update Item', 'vietis'),
      'view_item'             => __('View Item', 'vietis'),
      'view_items'            => __('View Items', 'vietis'),
      'search_items'          => __('Search Item', 'vietis'),
      'not_found'             => __('Not found', 'vietis'),
      'not_found_in_trash'    => __('Not found in Trash', 'vietis'),
      'featured_image'        => __('Featured Image', 'vietis'),
      'set_featured_image'    => __('Set featured image', 'vietis'),
      'remove_featured_image' => __('Remove featured image', 'vietis'),
      'use_featured_image'    => __('Use as featured image', 'vietis'),
      'insert_into_item'      => __('Insert into item', 'vietis'),
      'uploaded_to_this_item' => __('Uploaded to this item', 'vietis'),
      'items_list'            => __('Items list', 'vietis'),
      'items_list_navigation' => __('Items list navigation', 'vietis'),
      'filter_items_list'     => __('Filter items list', 'vietis'),
    ];

    $args = [
      'label'                 => __('Contact Demo', 'vietis'),
      'description'           => __('Contact Demo', 'vietis'),
      'labels'                => $labels,
      'supports'              => ['title'],
      'hierarchical'          => false,
      'public'                => false,
      'show_ui'               => true,
      'show_in_menu'          => true,
      'menu_position'         => 21,
      'menu_icon'             => 'dashicons-format-aside',
      'show_in_admin_bar'     => false,
      'show_in_nav_menus'     => false,
      'can_export'            => true,
      'has_archive'           => true,
      'exclude_from_search'   => true,
      'publicly_queryable'    => false,
      'rewrite'               => false,
      'capability_type'       => 'page',
      'show_in_rest'          => false,
    ];

    register_post_type(POST_TYPE_CONTACT_DEMO, $args);
  }

  function change_contact_demo_default_title($title)
  {
    $screen = get_current_screen();
    if ($screen->post_type === POST_TYPE_CONTACT_DEMO) {
      $title = __('Name', 'vietis');
    }

    return $title;
  }

  public function add_metabox_contact_demo()
  {
    add_meta_box('metabox_contact', __('Contact demo', 'vietis'), [$this, 'output_metabox_contact_demo'], [POST_TYPE_CONTACT_DEMO], 'normal', 'high');
  }

  public function output_metabox_contact_demo()
  {
    global $post;
    $email = get_post_meta($post->ID, 'email', true);
    $phone_country = get_post_meta($post->ID, 'phone_country', true);
    $phone = get_post_meta($post->ID, 'phone', true);
    $company = get_post_meta($post->ID, 'company', true);
    $job = get_post_meta($post->ID, 'job', true);
    $industry = get_post_meta($post->ID, 'industry', true);
    $product = get_post_meta($post->ID, 'product', true);
    $status = get_post_meta($post->ID, 'status', true);
    wp_nonce_field(NONCE, '_nonce');
    ob_start();
?>
    <div class="bootstrap">
      <div class="row">
        <div class="col-6">
          <div class="mb-3">
            <?= FormHelper::label(__('Email', 'vietis'), ['required' => true]) ?>
            <?= FormHelper::input('email', $email, ['type' => 'email', 'placeholder' => __('Email', 'vietis'), 'required' => true]) ?>
          </div>
        </div>

        <div class="col-6">
          <div class="mb-3">
            <div class="row">
              <div class="col-4">
                <?= FormHelper::label(__('Đầu số quốc gia', 'vietis'), ['required' => true]) ?>
                <?= FormHelper::input('phone_country', $phone_country, ['type' => 'text', 'placeholder' => __('Đầu số', 'vietis'), 'required' => true]) ?>
              </div>
              <div class="col-8">
                <?= FormHelper::label(__('Số điện thoại', 'vietis'), ['required' => true]) ?>
                <?= FormHelper::input('phone', $phone, ['type' => 'text', 'placeholder' => __('Số điện thoại', 'vietis'), 'required' => true]) ?>
              </div>
            </div>
          </div>
        </div>

        <div class="col-6">
          <div class="mb-3">
            <?= FormHelper::label(__('Tên công ty', 'vietis'), ['required' => true]) ?>
            <?= FormHelper::input('company', $company, ['type' => 'text', 'placeholder' => __('Tên công ty', 'vietis'), 'required' => true]) ?>
          </div>
        </div>

        <div class="col-6">
          <div class="mb-3">
            <?= FormHelper::label(__('Loại công việc', 'vietis'), ['required' => true]) ?>
            <?= FormHelper::input('job', $job, ['type' => 'text', 'placeholder' => __('Loại công việc', 'vietis'), 'required' => true]) ?>
          </div>
        </div>

        <div class="col-6">
          <div class="mb-3">
            <?= FormHelper::label(__('Sản phẩm yêu cầu', 'vietis'), ['required' => true]) ?>
            <?= FormHelper::select('product', DataHelper::get_products(), $product);?>
          </div>
        </div>

        <div class="col-6">
          <div class="mb-3">
            <?= FormHelper::label(__('Trạng thái', 'vietis'), ['required' => true]) ?>
            <?= FormHelper::select('status', DataHelper::get_status(),  $status);?>
          </div>
        </div>

        <div class="col-6">
          <div class="mb-3">
            <?= FormHelper::label(__('Lĩnh vực', 'vietis')) ?>
            <?= FormHelper::input('industry', $industry, ['type' => 'text', 'placeholder' => __('Lĩnh vực', 'vietis')]) ?>
          </div>
        </div>
      </div>
    </div>
<?php
    echo ob_get_clean();
  }

  public function save_metabox_contact_demo($post_id)
  {
    $post = get_post($post_id);
    $check_autosave = defined('DOING_AUTOSAVE') && DOING_AUTOSAVE;
    $check_edit_post = !current_user_can('edit_post', $post_id);
    $nonce = Arr::get($_POST, '_nonce', '');
    $check_nonce = (!$nonce || !wp_verify_nonce($nonce, NONCE));
    if ($check_autosave || $check_edit_post || $post->post_type != POST_TYPE_CONTACT_DEMO || $check_nonce) {
      return;
    }
    $email = Arr::get($_POST, 'email', '');
    $phone_country = Arr::get($_POST, 'phone_country', '');
    $phone = Arr::get($_POST, 'phone', '');
    $status = Arr::get($_POST, 'status');
    $company = Arr::get($_POST, 'company');
    $job = Arr::get($_POST, 'job');
    $industry = Arr::get($_POST, 'industry');
    $product = Arr::get($_POST, 'product');

    update_post_meta($post_id, 'email', sanitize_text_field($email));
    update_post_meta($post_id, 'phone_country', sanitize_text_field($phone_country));
    update_post_meta($post_id, 'phone', sanitize_text_field($phone));
    update_post_meta($post_id, 'status', sanitize_text_field($status));
    update_post_meta($post_id, 'company', sanitize_text_field($company));
    update_post_meta($post_id, 'job', sanitize_text_field($job));
    update_post_meta($post_id, 'industry', sanitize_text_field($industry));
    update_post_meta($post_id, 'product', sanitize_text_field($product));
  }

  public function posts_columns($columns)
  {
    unset($columns['post_image']);
    $columns = Arr::add_position($columns, 'title', __('Name', 'vietis'), 1);
    $columns = Arr::add_position($columns, 'email', __('Email', 'vietis'), 2);
    $columns = Arr::add_position($columns, 'phone', __('Phone number', 'vietis'), 3);
    $columns = Arr::add_position($columns, 'company', __('Company name', 'vietis'), 4);
    $columns = Arr::add_position($columns, 'job', __('Job type', 'vietis'), 5);
    $columns = Arr::add_position($columns, 'industry', __('Industry', 'vietis'), 6);
    $columns = Arr::add_position($columns, 'product', __('Product', 'vietis'), 7);
    $columns = Arr::add_position($columns, 'status', __('Status', 'vietis'), 8);
    return $columns;
  }

  public function posts_custom_column($column, $post_id)
  {
    switch ($column) {
      case 'email':
        echo get_post_meta($post_id, 'email', true);
        break;
      case 'phone':
        echo get_post_meta($post_id, 'phone_country', true);
        echo '-';
        echo get_post_meta($post_id, 'phone', true);
        break;
      case 'company':
        $company = get_post_meta($post_id, 'company', true);
        echo '<div class="text-truncate-3">'.$company.'</div>';
        break;
      case 'job':
        echo get_post_meta($post_id, 'job', true);
        break;
      case 'industry':
        echo get_post_meta($post_id, 'industry', true);
        break;
      case 'product':
        echo get_post_meta($post_id, 'product', true);
        break;
      case 'status':
        $status = get_post_meta($post_id, 'status', true);
        $class = $status == STATUS_PENDING ? 'text-bg-danger' : 'text-bg-success';
        echo '<span class="badge ' . $class . '">' . ($status == "" ? "" : ($status == STATUS_PENDING ? 'Chưa xử lý' : 'Đã xử lý')) . '</span>';
        break;
    }
  }
}

new class_register_post_type_contact_demo();
