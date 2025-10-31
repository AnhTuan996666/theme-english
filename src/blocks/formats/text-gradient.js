import {
  registerFormatType,
  applyFormat,
  removeFormat,
} from "@wordpress/rich-text";
import { BlockControls, RichTextToolbarButton } from "@wordpress/block-editor";
import {
  Popover,
  GradientPicker,
  CheckboxControl,
} from "@wordpress/components";
import { useState, useEffect } from "@wordpress/element";
import { __ } from "@wordpress/i18n";

const BACKGROUND_GRADIENT = [
  {
    name: "Color 1",
    gradient: "linear-gradient(135deg, #96deda 0%, #50c9c3 100%)",
    slug: "mau-01",
  },
  {
    name: "Color 2",
    gradient: "linear-gradient(315deg, #4481eb 0%, #04befe 100%)",
    slug: "mau-02",
  },
  {
    name: "Color 3",
    gradient: "linear-gradient(-225deg, #FFE29F 0%, #FFA99F 48%, #FF719A 100%)",
    slug: "mau-03",
  },
  {
    name: "Color 4",
    gradient: "linear-gradient(90deg, #92fe9d 0%, #00c9ff 100%)",
    slug: "mau-04",
  },
  {
    name: "Color 5",
    gradient: "linear-gradient(315deg, #fb8000 0%, #8100dd 100%)",
    slug: "mau-05",
  },
  {
    name: "Color 6",
    gradient: "linear-gradient(315deg, #ff303c 18%, #ff8200 100%)",
    slug: "mau-06",
  },
  {
    name: "Color 7",
    gradient: "linear-gradient(0deg, #0fd850 0%, #9ee316 100%)",
    slug: "mau-07",
  },
  {
    name: "Color 8",
    gradient: "linear-gradient(135deg, #ff303c 18%, #ff8200 100%)",
    slug: "mau-08",
  },
  {
    name: "Color 9",
    gradient: "linear-gradient(82.27deg, #3A5A98 3.46%, #CA2033 129.25%)",
    slug: "mau-09",
  },
];

registerFormatType("vietis/gradient-text", {
  title: __("Text Grandient", "vietis"),
  tagName: "span",
  className: "custom-text-color",
  attributes: {
    style: "style",
  },
  edit({ isActive, value, onChange }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isAnimation, setIsAnimation] = useState(true);
    const [selectedGradient, setSelectedGradient] = useState(null);

    useEffect(() => {
      const activeFormat = value.formats?.[value.start]?.find(
        (f) => f.type === "vietis/gradient-text"
      );
      if (activeFormat?.attributes?.style) {
        const match = activeFormat.attributes.style.match(
          /--background-gradient:\s*(.*?);/
        );
        if (match) setSelectedGradient(match[1]);
      }

      if (activeFormat?.attributes?.class) {
        const match =
          activeFormat.attributes.class.includes("animation-gradient");
        if (match) setIsAnimation(true);
      }
    }, [value]);

    useEffect(() => {
      if (!selectedGradient) {
        onChange(removeFormat(value, "vietis/gradient-text"));
        setIsOpen(false);
      } else {
        onChange(
          applyFormat(value, {
            type: "vietis/gradient-text",
            attributes: {
              style: selectedGradient ? `--background-gradient: ${selectedGradient};` : '',
              class: (isAnimation ? "animation-gradient" : "") + (selectedGradient ? " text-color-gradient" : ""),
            },
          })
        );
      }
    }, [selectedGradient, isAnimation]);

    return (
      <BlockControls>
        <RichTextToolbarButton
          icon="editor-textcolor"
          title={__("Text Grandient", "vietis")}
          onClick={() => setIsOpen(!isOpen)}
          isActive={isActive}
        />
        {isOpen && (
          <Popover position="bottom center" onClose={() => setIsOpen(false)}>
            <div style={{ padding: "15px" }}>
              <GradientPicker
                __nextHasNoMargin
                value={selectedGradient}
                gradients={BACKGROUND_GRADIENT}
                onChange={(gradient) => {
                  setSelectedGradient(gradient);
                }}
              />

              <CheckboxControl
                __nextHasNoMarginBottom
                label="Is Animation"
                checked={isAnimation}
                onChange={() => {
                  setIsAnimation(!isAnimation);
                }}
              />
            </div>
          </Popover>
        )}
      </BlockControls>
    );
  },
});
