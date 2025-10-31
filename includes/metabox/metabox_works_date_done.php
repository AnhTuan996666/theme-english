<?php
class metabox_date_done_works {
  public function __construct() {
    add_action('add_meta_boxes', [$this, 'meta_boxes']);
    add_action('save_post', [$this, 'save']); // Action to save metabox
  }

  public function meta_boxes() {
    add_meta_box('metabox_date_done_works', __('Date Done', 'vietis'), [$this, 'output'], [POST_TYPE_CASE_STUDY], 'side', 'default');
  }

  public function output() {
    global $post;
    $date_done = get_post_meta($post->ID, 'date_done', true );
    ?>
      <div class="components-panel__body components-panel__body--url">
        <div class="components-base-control">
          <div class="components-base-control__field">
            <input type="date" name="date_done" class="components-text-control__input" placeholder="<?= __('Date Done', 'vietis'); ?>" value="<?= esc_attr($date_done); ?>">
          </div>
        </div>
      </div>
    <?php
  }

  public function save($post_id) {
    global $post_type;
    $check_autosave = defined( 'DOING_AUTOSAVE') && DOING_AUTOSAVE; // Check Autosave
    $check_revision = !isset($_POST['post_ID']) || $post_id != $_POST['post_ID']; // Check Revision
    $check_edit_post_1 = !current_user_can('edit_post', $post_id); // Check if user can edit the post.
    $check_edit_post_2 = !in_array($post_type, [POST_TYPE_CASE_STUDY]); // Check if user can edit the post.
    if ($check_autosave || $check_revision || $check_edit_post_1 || $check_edit_post_2){
      return $post_id;
    }
    $date_done = (isset($_POST['date_done']) ? $_POST['date_done'] : '');
    update_post_meta($post_id, 'date_done', $date_done);
  }
}

new metabox_date_done_works();
