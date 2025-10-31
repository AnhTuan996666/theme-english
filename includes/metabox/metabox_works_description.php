<?php
class metabox_description_work_works {
  public function __construct() {
    add_action('add_meta_boxes', [$this, 'meta_boxes']);
    add_action('save_post', [$this, 'save']); // Action to save metabox
  }

  public function meta_boxes() {
    add_meta_box('metabox_description_work_works', __('Description', 'vietis'), [$this, 'output'], [POST_TYPE_CASE_STUDY], 'side', 'default');
  }

  public function output() {
    global $post;
    $description_work = get_post_meta($post->ID, 'description_work', true);
    ?>
      <div class="components-panel__body components-panel__body--url">
        <div class="components-base-control">
          <div class="components-base-control__field">
            <textarea style="width: 100%" rows="4" name="description_work"><?=$description_work?></textarea>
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
    $description_work = (isset($_POST['description_work']) ? $_POST['description_work'] : '');
    update_post_meta($post_id, 'description_work', $description_work);
  }
}

new metabox_description_work_works();
