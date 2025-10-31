<?php
    global $wp_query;
    $keyword = filter_input(INPUT_GET, 'keyword');
    $category = (array)Arr::get($_GET, 'category');
    $tag = (array)Arr::get($_GET, 'tags');

    $category = Arr::flattenArray($category);
    $tag = Arr::flattenArray($tag);

    $args = [
        'post_type' => 'works',
        'posts_per_page' => -1,
        's' => $keyword,
        'tax_query' => [
            'relation' => 'AND',
        ],
    ];

    if (!empty($category)) {
        $args['tax_query'][] = [
            'taxonomy' => 'work-category',
            'field' => 'term_id',
            'terms' => $category,
        ];
    }

    if (!empty($tag)) {
        $args['tax_query'][] = [
            'taxonomy' => 'work-tag',
            'field' => 'term_id',
            'terms' => $tag,
        ];
    }

    $query = new WP_Query($args);
    $total = $query->found_posts;

    $categories = get_terms([
        'taxonomy' => 'work-category',
        'hide_empty' => false
    ]);

    $tags = get_terms([
        'taxonomy' => 'work-tag',
        'hide_empty' => false
    ]);
?>

<div class="multisearch">
    <div class="container">
        <form action="" method="GET" class="multisearch-form" id="multisearch-form">
            <?php FormHelper::nonce_field(NONCE); ?>
            <input type="hidden" name="h" value="">

            <div class="multisearch-form__wrap">
                <div class="multisearch-form-item">
                    <a href="#" class="multisearch-form-item__cap js-itemCap"><?= __("Categories", "vietis") ?></a>
                    <div class="multisearch-form-item-check js-itemCheck" style="display: none;">
                        <div class="wrap">
                            <ul class="list form-check-list-term js-list-category">
                                <?php foreach ($categories as $cat): ?>
                                    <li class="item">
                                        <input class="check-input auto-submit" id="cat-<?= $cat->term_id; ?>" type="checkbox" name="category[]" value="<?= $cat->term_id; ?>" <?= in_array($cat->term_id, $category) ? 'checked' : ''; ?>>
                                        <label for="cat-<?= $cat->term_id; ?>">
                                            <?= $cat->name; ?> (<?= $cat->count; ?>)
                                        </label>
                                    </li>
                                <?php endforeach; ?>

                                <?php if (count($categories) > 6): ?>
                                    <li class="item all-categories">
                                        <a class="js-show-more-category" href="#" data-hide="Hide Categories (<?= count($categories); ?>)" data-show="All Categories (<?= count($categories); ?>)">All Categories (<?= count($categories); ?>)</a>
                                    </li>
                                <?php endif; ?>
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="multisearch-form-item multisearch-form-item--tag">
                    <a href="#" class="multisearch-form-item__cap js-itemCap"><?= __("Tags", "vietis") ?></a>
                    <div class="multisearch-form-item-check js-itemCheck" style="display: none;">
                        <div class="wrap">
                            <ul class="list form-check-list-term js-list-work-tag">
                                <?php foreach ($tags as $tg): ?>
                                    <li class="item">
                                        <input class="check-input auto-submit" id="tag-<?= $tg->term_id; ?>" type="checkbox" name="tags[]" value="<?= $tg->term_id; ?>" <?= in_array($tg->term_id, $tag) ? 'checked' : ''; ?>>
                                        <label for="tag-<?= $tg->term_id; ?>">
                                            <?= $tg->name; ?> (<?= $tg->count; ?>)
                                        </label>
                                    </li>
                                <?php endforeach; ?>

                                <?php if (count($tags) > 6): ?>
                                    <li class="item all-tags">
                                        <a class="js-show-more-tag" href="#" data-hide="Hide Tags (<?= count($tags); ?>)" data-show="All Tags (<?= count($tags); ?>)">All Tags (<?= count($tags); ?>)</a>
                                    </li>
                                <?php endif; ?>
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="multisearch-form-item multisearch-form-item--result">
                    <span class="multisearch-form-item__txt"><?= sprintf(__('%s Results', 'vietis'), $total); ?></span>
                </div>

                <div class="multisearch-form-item multisearch-form-item--search">
                    <input type="search" class="multisearch-form-item__input" name="keyword" value="<?= esc_attr($keyword); ?>" placeholder="<?= __("Search news", 'vietis') ?>">
                    <button type="submit" class="multisearch-form-item__btn"><img src="<?= RESOURCE_HOST . '/assets/img/web/block/work/icon-search.svg' ?>" alt=""></button>
                </div>
            </div>
        </form>
    </div>
</div>

<script>
    (function($) {
        $(document).ready(function() {
            var submitTimeout;
            $('.auto-submit').on('change', function() {
                clearTimeout(submitTimeout);
                submitTimeout = setTimeout(function() {
                    $('#multisearch-form').submit();
                }, 1000);
            });
        });
    })(jQuery);
</script>