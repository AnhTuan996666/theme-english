<?php
  global $registerBlock;
  $registerBlock[] = [
    'block_type' => 'create-block/chart',
    'callback' => 'shortcode_block_chart'
  ];

  function shortcode_block_chart($atts, $content)
  {
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);

    $data = Arr::get($atts, 'data',  []);
    $title = Arr::get($data, 'title');
    $items = Arr::get($atts, 'items');
    
    foreach ($items as $item) {
      $xLabel[] = $item["xLabel"];

      foreach ($item["metrics"] as $metric) {
        $label = $metric['label'];
        $color = $metric['color'];
        $number = (int) $metric['number'] | 0;
        
        if (!isset($dataMap[$label])) {
          $dataMap[$label] = [
            'label' => $label,
            'backgroundColor' => $color,
            'borderColor' => $color,
            'data' => []
          ];
        }
        $dataMap[$label]['data'][] = $number;
      }
    }

    $datasets = array_values($dataMap);
    $code = rand(00000, 99999);
    ob_start();
?>
    <div class="block block-chart block-chart-<?= $code ?>"  style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="wrap">
        <div class="text">
          <div class="title">
            <h3 class="fs-3"><?= $title; ?></h3>
          </div>
        </div>
      </div>
      <div class="cover">
        <div class="wrapper-item">
          <canvas id="myChartMetrics-<?= $code ?>"></canvas>
        </div>
      </div>
    </div>
  </div>

  <script>
    (function($) {
      $(function() {
        var xLabel = <?= json_encode($xLabel) ?>;
        var datasets = <?= json_encode($datasets) ?>;
        let myChart;

        function createChart() {
          let ctx = document.getElementById('myChartMetrics-<?= $code ?>').getContext("2d");
          let isMobile = $(window).width() <= 768;

          if (myChart) {
            myChart.destroy();
          }

          myChart = new Chart(ctx, {
            type: "bar",
            data: {
              labels: xLabel,
              datasets: datasets,
            },
            options: {
              indexAxis: isMobile ? 'x' : 'y',
              elements: {
                bar: {
                  borderWidth: 2,
                },
              },
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: "bottom",
                  labels: {
                    font: {
                      size: 12,
                    },
                    color: '#36454F'
                  },
                },
              },
              scales: {
                x: {
                  ticks: {
                    font: {
                      size: 12,
                    },
                    color: '#212A30',
                  },
                },
                y: {
                  ticks: {
                    font: {
                      size: 14,
                      weight: 'bold'
                    },
                    color: '#36454F',
                    
                  },
                }
              }
            },
          });
        }

        createChart();
        $(window).resize(function () {
          createChart();
        });
      });
    })(jQuery);
  </script>
<?php
  return ob_get_clean();
  }
?>
