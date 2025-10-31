<?php
if (!defined('ABSPATH')) exit;

class metabox_header_setting_background {
  private $meta_key = '_header_background_white';
  private $nonce_action = 'header_background_nonce';
  private $nonce_name = 'header_background_nonce';

  public function __construct() {
    add_action('add_meta_boxes', [$this, 'add_meta_box']);
    add_action('save_post', [$this, 'save_meta_box']);
    add_action('wp_footer', [$this, 'add_header_background']);
  }

  public function add_meta_box() {
    add_meta_box(
      'header_background',
      __('Header Background', 'vietis'),
      [$this, 'render_meta_box'],
      'page',
      'side',
      'default'
    );
  }

  public function render_meta_box($post) {
    $value = get_post_meta($post->ID, $this->meta_key, true);
    wp_nonce_field($this->nonce_action, $this->nonce_name);
    ?>
    <div class="components-panel__body">
      <div class="components-base-control">
        <div class="components-base-control__field">
          <label>
            <input type="checkbox" 
                   name="header_background_white" 
                   value="1" 
                   <?php checked($value, '1'); ?>>
            <?php _e('Enable white background', 'vietis'); ?>
          </label>
        </div>
      </div>
    </div>
    <?php
  }

  public function save_meta_box($post_id) {
    global $post_type;
    
    // Check nonce
    if (!isset($_POST[$this->nonce_name]) || 
        !wp_verify_nonce($_POST[$this->nonce_name], $this->nonce_action)) {
      return $post_id;
    }

    // Check Autosave
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
      return $post_id;
    }

    // Check permissions
    if (!current_user_can('edit_post', $post_id)) {
      return $post_id;
    }

    // Check post type
    if ($post_type !== 'page') {
      return $post_id;
    }

    $value = isset($_POST['header_background_white']) ? '1' : '0';
    update_post_meta($post_id, $this->meta_key, $value);
  }

  public function add_header_background() {
    if (is_page() && get_post_meta(get_the_ID(), $this->meta_key, true) === '1') {
      ?>
      <script>
      document.addEventListener('DOMContentLoaded', () => 
        document.querySelectorAll('.block-header').forEach(h => h.classList.add('bg-white'))
      );
      </script>
      <?php
    }
  }
}

new metabox_header_setting_background(); 