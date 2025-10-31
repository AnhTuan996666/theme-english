<?php get_header(); ?>

<main class="main-content">
  <article class="page-article">

    <div class="page-content">
      <div class="holder block-404">
        <div class="block block-404">
          <div class="img-404">
            <img src="<?= RESOURCE_HOST . '/assets/img/web/404.png'; ?>" alt="404" />
          </div>
          <div class="content-404">
            <h3><?= __('ERROR PAGE', 'vietis'); ?></h3>
            <div class="text-404">404</div>
            <h3><?= __('Oops, page not found!', 'vietis'); ?></h3>
            <p class="fs-body"><?= __("It appears that the page you're looking for doesn't exist.</br>You may have mistyped the address, or the page may have been removed.", 'vietis'); ?></p>
            <div>
              <a href="<?= home_url(); ?>" class="btn btn-warning fs-subtitle"><?= __('Back to Home', 'vietis'); ?></a>
            </div>
          </div>
        </div>
      </div>
    </div><!-- .page-content -->

  </article><!-- .page-article -->
</main><!-- .main-content -->

<?php get_footer(); ?>