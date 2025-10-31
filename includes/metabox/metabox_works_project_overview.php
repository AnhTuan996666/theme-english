<?php
class metabox_works_project_overview {
    private $fields = [
        'client' => 'Client',
        'industry' => 'Industry',
        'solution' => 'Solution Type'
    ];

    public function __construct() {
        add_action('add_meta_boxes', [$this, 'meta_boxes']);
        add_action('save_post', [$this, 'save']);
    }

    public function meta_boxes() {
        add_meta_box('metabox_project_overview_works', __('Project Overview', 'vietis'), [$this, 'output'], [POST_TYPE_CASE_STUDY], 'side', 'default');
    }

    public function output() {
        global $post;
    ?>
        <div class="components-panel__body components-panel__body--url">
            <div class="components-base-control">
                <?php  foreach ($this->fields as $key => $label): ?>
                <?php
                    $value = get_post_meta($post->ID, $key, true);
                ?>
                    <p class="pt-2"><?= $label; ?></p>
                    <div class="components-base-control__field">
                        <input type="text" name="<?php echo esc_attr($key); ?>" class="components-text-control__input" placeholder="<?php echo esc_attr__($label, 'vietis'); ?>" value="<?php echo esc_attr($value); ?>">
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <?php
    }

    public function save($post_id) {
        global $post_type;

        if (
            defined('DOING_AUTOSAVE') && DOING_AUTOSAVE ||
            !isset($_POST['post_ID']) || $post_id != $_POST['post_ID'] ||
            !current_user_can('edit_post', $post_id) ||
            !in_array($post_type, [POST_TYPE_CASE_STUDY])
        ) {
            return $post_id;
        }

        foreach ($this->fields as $key => $label) {
            $value = isset($_POST[$key]) ? sanitize_text_field($_POST[$key]) : '';
            update_post_meta($post_id, $key, $value);
        }
    }
}

new metabox_works_project_overview();
