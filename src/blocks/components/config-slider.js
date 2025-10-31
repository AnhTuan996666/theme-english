import {
  SelectControl,
  FormToggle,
  TabPanel,
  __experimentalInputControl as InputControl,
  __experimentalUnitControl as UnitControl,
  __experimentalBoxControl as BoxControl,
  __experimentalBorderControl as BorderControl,
} from "@wordpress/components";
import { ColorPaletteControl } from "@wordpress/block-editor";

export function SliderControl({ slider = {}, setAttributes, name }) {
  const OPTIONS_BOOLEAN = [
    {
      label: "SELECT",
      value: "",
    },
    {
      label: "YES",
      value: "yes",
    },
    {
      label: "NO",
      value: "no",
    },
  ];

  const PAGINATION_STYLE = [
    {
      label: "Dots",
      value: "",
    },
    {
      label: "Bullets",
      value: "bullets",
    },
    {
      label: "Fraction",
      value: "fraction",
    },
    {
      label: "Progress",
      value: "progressbar",
    },
  ];

  const DRIECTION = [
    {
      label: "Horizontal",
      value: "horizontal",
    },
    {
      label: "Vertical",
      value: "vertical",
    },
  ];

  const SLIDES_PER_VIEW = [
    { label: "Select", value: "" },
    { label: "1", value: 1 },
    { label: "2", value: 2 },
    { label: "3", value: 3 },
    { label: "4", value: 4 },
    { label: "5", value: 5 },
    { label: "6", value: 6 },
    { label: "7", value: 7 },
    { label: "8", value: 8 },
    { label: "9", value: 9 },
    { label: "10", value: 10 },
    { label: "Auto", value: "auto" },
  ];

  const ROWS = [
    { label: "1", value: 1 },
    { label: "2", value: 2 },
    { label: "3", value: 3 },
    { label: "4", value: 4 },
    { label: "5", value: 5 },
    { label: "6", value: 6 },
    { label: "7", value: 7 },
    { label: "8", value: 8 },
    { label: "9", value: 9 },
    { label: "10", value: 10 },
  ];

  const EFFECT = [
    { label: "Select", value: "" },
    { label: "Fade", value: "fade" },
    { label: "Cube", value: "cube" },
    { label: "Flip", value: "flip" },
    { label: "Coverflow", value: "coverflow" },
    { label: "Cards", value: "cards" },
    { label: "Marquee", value: "marquee" },
  ];

  const OBJECT_FIT_ITEM = [
    { label: "Select", value: "" },
    { label: "fill", value: "fill" },
    { label: "contain", value: "contain" },
    { label: "cover", value: "cover" },
    { label: "none", value: "none" },
    { label: "scale-down", value: "scale-down" },
  ];

  const COLOR_BORDER_ITEM = [
    { name: "Primary", color: "#2965C9" },
    { name: "Primary Hover", color: "#2c3894" },
    { name: "Secondary", color: "#ff8321" },
    { name: "Error", color: "#b81c23" },
    { name: "Text", color: "#222" },
  ];

  return (
    <>
      <div className="row">
        <div className="col-6">
          <FormToggle
            checked={slider?.autoHeight || false}
            onChange={(value) =>
              setAttributes({
                [name]: {
                  ...slider,
                  autoHeight: !slider?.autoHeight,
                },
              })
            }
          />{" "}
          <label class="label-custom">AUTOHEIGHT</label>
          <br />
          <br />
        </div>
        <div className="col-6">
          <FormToggle
            checked={slider?.navigation || false}
            onChange={(value) =>
              setAttributes({
                [name]: {
                  ...slider,
                  navigation: !slider?.navigation,
                },
              })
            }
          />{" "}
          <label class="label-custom">NAVIGATION</label>
          <br />
          <br />
        </div>
        <div className="col-6">
          <FormToggle
            checked={slider?.loop || false}
            onChange={(value) =>
              setAttributes({
                [name]: {
                  ...slider,
                  loop: !slider?.loop,
                },
              })
            }
          />{" "}
          <label class="label-custom">LOOP</label>
          <br />
          <br />
        </div>
        <div className="col-6">
          <FormToggle
            checked={slider?.centeredSlides || false}
            onChange={(value) =>
              setAttributes({
                [name]: {
                  ...slider,
                  centeredSlides: !slider?.centeredSlides,
                },
              })
            }
          />{" "}
          <label class="label-custom">Align right</label>
          <br />
          <br />
        </div>
        <div className="col-6">
          <FormToggle
            checked={slider?.pagination || false}
            onChange={(value) =>
              setAttributes({
                [name]: {
                  ...slider,
                  pagination: !slider?.pagination,
                },
              })
            }
          />{" "}
          <label class="label-custom">PAGINATION</label>
          <br />
          <br />
          {slider?.pagination && (
            <SelectControl
              label="PAGINATION STYLE"
              value={slider?.paginationStyle || ""}
              options={PAGINATION_STYLE}
              onChange={(value) =>
                setAttributes({
                  [name]: {
                    ...slider,
                    paginationStyle: value,
                  },
                })
              }
            />
          )}
        </div>
        <div className="col-6">
          <FormToggle
            checked={slider?.autoplay || false}
            onChange={(value) =>
              setAttributes({
                [name]: {
                  ...slider,
                  autoplay: !slider?.autoplay,
                },
              })
            }
          />{" "}
          <label class="label-custom">AUTOPLAY</label>
          <br />
          <br />
          {slider?.autoplay && (
            <>
              <InputControl
                label="Autoplay Delay"
                value={slider?.autoplayDelay || 2500}
                placeholder="2500"
                onChange={(value) =>
                  setAttributes({
                    [name]: {
                      ...slider,
                      autoplayDelay: value,
                    },
                  })
                }
              />
            </>
          )}
        </div>
        {slider?.autoplay && (
          <div className="col-6">
            <FormToggle
              checked={slider?.pauseOnMouseEnter || false}
              onChange={(value) =>
                setAttributes({
                  [name]: {
                    ...slider,
                    pauseOnMouseEnter: !slider?.pauseOnMouseEnter,
                  },
                })
              }
            />{" "}
            <label class="label-custom">pauseOnMouse</label>
            <br />
            <br />
          </div>
        )}
        <div className="col-6">
          <SelectControl
            label="SLIDER DRIECTION"
            value={slider?.direction || ""}
            options={DRIECTION}
            onChange={(value) =>
              setAttributes({
                [name]: {
                  ...slider,
                  direction: value,
                },
              })
            }
          />
        </div>
        <div className="col-6">
          <SelectControl
            label="EFFECT"
            value={slider?.effect || ""}
            options={EFFECT}
            onChange={(value) =>
              setAttributes({
                [name]: {
                  ...slider,
                  effect: value,
                },
              })
            }
          />
        </div>

        <div className="col-6">
          <SelectControl
            label="OBJECT FIT ITEM"
            value={slider?.objectFitItem || "cover"}
            options={OBJECT_FIT_ITEM}
            onChange={(value) => {
              setAttributes({
                [name]: {
                  ...slider,
                  objectFitItem: value,
                },
              });
            }}
          />
        </div>
        <div className="col-6">
          <InputControl
            label="SPEED"
            value={slider?.speed || 300}
            placeholder="300"
            onChange={(value) =>
              setAttributes({
                [name]: {
                  ...slider,
                  speed: value,
                },
              })
            }
          />
        </div>
        <div className="col-12">
          <BoxControl
            values={slider?.padding}
            label="PADDING ITEM"
            onChange={(value) => {
              setAttributes({
                [name]: {
                  ...slider,
                  paddingItem: value,
                },
              });
            }}
          />
        </div>

        {(slider?.navigation || slider?.pagination) && (
          <div className="col-12">
            <label class="label-custom">COLOR</label>
            <ColorPaletteControl
              value={slider?.color || ""}
              onChange={(value) =>
                setAttributes({
                  [name]: {
                    ...slider,
                    color: value,
                  },
                })
              }
            />
          </div>
        )}
      </div>
      <TabPanel
        className="my-tab-panel"
        activeClass="active-tab"
        onSelect={(tabName) => {
          console.log("Selecting tab", tabName);
        }}
        tabs={[
          {
            name: "1920",
            title: <span class="dashicons dashicons-desktop"></span>,
            className: "desktop",
            size: "1920px",
          },
          {
            name: "1280",
            title: <span class="dashicons dashicons-laptop"></span>,
            className: "laptop",
            size: "1280px",
          },
          {
            name: "768",
            title: <span class="dashicons dashicons-tablet"></span>,
            className: "tablet",
            size: "768px",
          },
          {
            name: "375",
            title: <span class="dashicons dashicons-smartphone"></span>,
            className: "mobile",
            size: "375px",
          },
        ]}
      >
        {(tab) => {
          const screen = tab.name;
          const config = slider[screen] || {};
          return (
            <>
              <p>Display configuration for max screen: {tab?.size}</p>
              <div className="row">
                <div className="col-6">
                  <SelectControl
                    label="SLIDES PER VIEW"
                    value={config?.slidesPerView || ""}
                    options={SLIDES_PER_VIEW}
                    onChange={(value) =>
                      setAttributes({
                        [name]: {
                          ...slider,
                          [screen]: {
                            ...config,
                            slidesPerView: value,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div className="col-6">
                  <SelectControl
                    label="ROWS"
                    value={config?.rows || ""}
                    options={ROWS}
                    onChange={(value) =>
                      setAttributes({
                        [name]: {
                          ...slider,
                          [screen]: {
                            ...config,
                            rows: value,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div className="col-6">
                  <InputControl
                    label="SPACE BETWEEN"
                    value={config?.spaceBetween || ""}
                    placeholder="0"
                    onChange={(value) =>
                      setAttributes({
                        [name]: {
                          ...slider,
                          [screen]: {
                            ...config,
                            spaceBetween: value,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div className="col-6">
                  <UnitControl
                    label="MARGIN RIGHT"
                    value={config?.marginRight || ""}
                    placeholder="0"
                    onChange={(value) =>
                      setAttributes({
                        [name]: {
                          ...slider,
                          [screen]: {
                            ...config,
                            marginRight: value,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div className="col-6">
                  <UnitControl
                    label="HEIGHT"
                    value={config?.height}
                    placeholder="650"
                    onChange={(value) =>
                      setAttributes({
                        [name]: {
                          ...slider,
                          [screen]: {
                            ...config,
                            height: value,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div className="col-6">
                  <UnitControl
                    label="BORDER RADIUS ITEM"
                    value={config?.borderRadiusItem || 0}
                    placeholder="0"
                    onChange={(value) =>
                      setAttributes({
                        [name]: {
                          ...slider,
                          [screen]: {
                            ...config,
                            borderRadiusItem: value,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div className="col-6">
                  <BorderControl
                    colors={COLOR_BORDER_ITEM}
                    value={config?.borderItem}
                    label="BORDER ITEM"
                    onChange={(value) => {
                      setAttributes({
                        [name]: {
                          ...slider,
                          [screen]: {
                            ...config,
                            borderItem: value,
                          },
                        },
                      });
                    }}
                  />
                </div>
              </div>
            </>
          );
        }}
      </TabPanel>
    </>
  );
}
