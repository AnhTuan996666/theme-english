import { useState } from "react";
import {
  __experimentalBoxControl as BoxControl,
  SelectControl as Select,
  GradientPicker,
} from "@wordpress/components";
import { ColorPaletteControl } from "@wordpress/block-editor";
import { ImageVideoSelect } from "../components/image-video-upload";

export function processConfigBlock({ config }) {
  let data = {};
  if (!config) return data;

  data.block = {};

  // POSTION
  // if (config?.position) data.block.position = config?.position;
  if (["relative", "absolute", "fixed"].includes(config?.position)) {
    // data.block.top = config?.positionValues?.top || "";
    // data.block.right = config?.positionValues?.right || "";
    // data.block.bottom = config?.positionValues?.bottom || "";
    // data.block.left = config?.positionValues?.left || "";
  }
  // END: POSTION

  // MARGIN
  // data.block.marginTop = config?.margin?.top || "";
  // data.block.marginRight = config?.margin?.right || "";
  // data.block.marginBottom = config?.margin?.bottom || "";
  // data.block.marginLeft = config?.margin?.left || "";
  // END: MARGIN

  // PADDING
  data.block.paddingTop = config?.padding?.top || "";
  data.block.paddingRight = config?.padding?.right || "";
  data.block.paddingBottom = config?.padding?.bottom || "";
  data.block.paddingLeft = config?.padding?.left || "";
  // END: PADDING

  // BORDER RADIUS
  let borderRadius = config?.borderRadius?.top || "0px";
  borderRadius += " " + config?.borderRadius?.right || "0px";
  borderRadius += " " + config?.borderRadius?.bottom || "0px";
  borderRadius += " " + config?.borderRadius?.left || "0px";
  data.block.borderRadius = borderRadius;
  // END: BORDER RADIUS

  // BACKGROUND
  if (config?.backgroundType === "color") {
    data.block.backgroundImage = config?.backgroundColor || "";
  }

  if (config?.backgroundType === "image") {
    data.block.backgroundImage = "url(" + config?.backgroundImage?.url + ")";
    data.block.backgroundSize = config?.backgroundSize || "";
    data.block.backgroundPosition = config?.backgroundPosition || "";
    data.block.backgroundRepeat = config?.backgroundRepeat || "";
    data.block.backgroundColor = config?.backgroundImageColor || "";
  }
  // END: BACKGROUND
  return data;
}

export function ProcessConfigVideo({ config }) {
  if (config?.backgroundType !== "video") return <></>;
  if (!config?.backgroundVideo?.url) return <></>;

  return (
    <>
      <video
        loop="loop"
        muted="muted"
        autoplay="autoplay"
        playsinline
        width="100%"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: "100%",
          height: "100%",
          objectFit: config?.videoObjectFit,
        }}
      >
        <source
          src={config?.backgroundVideo?.url}
          type={config?.backgroundVideo?.mime}
        />
      </video>
    </>
  );
}

export function ConfigBlock({ config, setAttributes, name }) {
  const POSITION = [
    { label: "Select", value: "" },
    { label: "relative", value: "relative" },
    { label: "absolute", value: "absolute" },
    { label: "fixed", value: "fixed" },
    { label: "static", value: "static" },
    { label: "sticky", value: "sticky" },
  ];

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
      gradient:
        "linear-gradient(-225deg, #FFE29F 0%, #FFA99F 48%, #FF719A 100%)",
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
  ];

  const BACKGROUND = [
    { label: "Select", value: "" },
    { label: "Background color", value: "color" },
    { label: "Background image", value: "image" },
    { label: "Background video", value: "video" },
  ];

  let BACKGROUND_SIZE = [
    { label: "Select", value: "" },
    {
      label: "Auto",
      value: "auto",
    },
    {
      label: "Contain",
      value: "contain",
    },
    {
      label: "Cover",
      value: "cover",
    },
  ];

  const VIDEO_OBJECT_FIT = [
    { label: "Select", value: "" },
    {
      label: "Auto",
      value: "auto",
    },
    {
      label: "Contain",
      value: "contain",
    },
    {
      label: "Cover",
      value: "cover",
    },
    {
      label: "Fill",
      value: "fill",
    },
    {
      label: "None",
      value: "none",
    },
    {
      label: "Scale Down",
      value: "scale-down",
    },
  ];

  let BACKGROUND_POSITION = [
    { label: "Select", value: "" },
    {
      label: "left top",
      value: "left top",
    },
    {
      label: "left center",
      value: "left center",
    },
    {
      label: "left bottom",
      value: "left bottom",
    },
    {
      label: "center top",
      value: "center top",
    },
    {
      label: "center center",
      value: "center center",
    },
    {
      label: "center bottom",
      value: "center bottom",
    },
    {
      label: "right top",
      value: "right top",
    },
    {
      label: "right center",
      value: "right center",
    },
    {
      label: "right bottom",
      value: "right bottom",
    },
  ];

  let BACKGROUND_REPEAT = [
    { label: "Select", value: "" },
    {
      label: "No Repeat",
      value: "no-repeat",
    },
    {
      label: "Repeat",
      value: "repeat",
    },
    {
      label: "Repeat X",
      value: "repeat-x",
    },
    {
      label: "Repeat Y",
      value: "repeat-y",
    },
  ];

  return (
    <>
      <Select
        label="POSITION"
        value={config?.position}
        options={POSITION}
        onChange={(value) => {
          setAttributes({
            [name]: {
              ...config,
              position: value,
            },
          });
        }}
      />
      {["relative", "absolute", "fixed"].includes(config?.position) && (
        <BoxControl
          values={config?.positionValues}
          label="POSITION"
          inputProps={false}
          onChange={(value) => {
            setAttributes({
              [name]: {
                ...config,
                positionValues: value,
              },
            });
          }}
        />
      )}

      <BoxControl
        values={config?.margin}
        label="MARGIN"
        inputProps={false}
        onChange={(value) => {
          setAttributes({
            [name]: {
              ...config,
              margin: value,
            },
          });
        }}
      />

      <BoxControl
        values={config?.padding}
        label="PADDING"
        inputProps={false}
        onChange={(value) => {
          setAttributes({
            [name]: {
              ...config,
              padding: value,
            },
          });
        }}
      />

      <BoxControl
        values={config?.borderRadius}
        label="BORDER RADIUS"
        onChange={(value) => {
          setAttributes({
            [name]: {
              ...config,
              borderRadius: value,
            },
          });
        }}
      />

      <Select
        label="BACKGROUND"
        value={config?.backgroundType}
        options={BACKGROUND}
        onChange={(value) => {
          setAttributes({
            [name]: {
              ...config,
              backgroundType: value,
            },
          });
        }}
      />

      {config?.backgroundType === "image" && (
        <>
          <div className="image-video-list-item">
            <ImageVideoSelect
              items={config?.backgroundImage}
              multiple={false}
              allowedTypes={["image"]}
              onChange={(media, item) => {
                let value = {
                  ...item,
                  id: media?.id,
                  url: media?.url,
                  alt: media?.title,
                  type: media?.type,
                  filename: media?.filename,
                  mime: media?.mime,
                };
                setAttributes({
                  [name]: {
                    ...config,
                    backgroundImage: value,
                  },
                });
              }}
              onAdd={(media) => {
                let value = {
                  id: media?.id,
                  url: media?.url,
                  alt: media?.title,
                  type: media?.type,
                  filename: media?.filename,
                  mime: media?.mime,
                };
                setAttributes({
                  [name]: {
                    ...config,
                    backgroundImage: value,
                  },
                });
              }}
              onDelete={() => {
                setAttributes({
                  [name]: {
                    ...config,
                    backgroundImage: null,
                  },
                });
              }}
            />
          </div>
          <Select
            label="BACKGROUND SIZE"
            value={config?.backgroundSize}
            options={BACKGROUND_SIZE}
            onChange={(value) => {
              setAttributes({
                [name]: {
                  ...config,
                  backgroundSize: value,
                },
              });
            }}
          />

          <Select
            label="BACKGROUND POSITION"
            value={config?.backgroundPosition}
            options={BACKGROUND_POSITION}
            onChange={(value) => {
              setAttributes({
                [name]: {
                  ...config,
                  backgroundPosition: value,
                },
              });
            }}
          />

          <Select
            label="BACKGROUND REPEAT"
            value={config?.backgroundRepeat}
            options={BACKGROUND_REPEAT}
            onChange={(value) => {
              setAttributes({
                [name]: {
                  ...config,
                  backgroundRepeat: value,
                },
              });
            }}
          />

          <ColorPaletteControl
            value={config?.backgroundImageColor}
            onChange={(value) => {
              setAttributes({
                [name]: {
                  ...config,
                  backgroundImageColor: value,
                },
              });
            }}
          />
        </>
      )}

      {config?.backgroundType === "video" && (
        <>
          <div className="image-video-list-item">
            <ImageVideoSelect
              items={config?.backgroundVideo}
              multiple={false}
              allowedTypes={["video"]}
              onChange={(media, item) => {
                let value = {
                  ...item,
                  id: media?.id,
                  url: media?.url,
                  alt: media?.title,
                  type: media?.type,
                  filename: media?.filename,
                  mime: media?.mime,
                };
                setAttributes({
                  [name]: {
                    ...config,
                    backgroundVideo: value,
                  },
                });
              }}
              onAdd={(media) => {
                let value = {
                  id: media?.id,
                  url: media?.url,
                  alt: media?.title,
                  type: media?.type,
                  filename: media?.filename,
                  mime: media?.mime,
                };
                setAttributes({
                  [name]: {
                    ...config,
                    backgroundVideo: value,
                  },
                });
              }}
              onDelete={() => {
                setAttributes({
                  [name]: {
                    ...config,
                    backgroundVideo: null,
                  },
                });
              }}
            />
          </div>
          <Select
            label="OBJECT FIT"
            value={config?.videoObjectFit}
            options={VIDEO_OBJECT_FIT}
            onChange={(value) => {
              setAttributes({
                [name]: {
                  ...config,
                  videoObjectFit: value,
                },
              });
            }}
          />
        </>
      )}

      {config?.backgroundType === "color" && (
        <GradientPicker
          __nextHasNoMargin
          value={config?.backgroundColor}
          gradients={BACKGROUND_GRADIENT}
          onChange={(value) => {
            setAttributes({
              [name]: {
                ...config,
                backgroundColor: value,
              },
            });
          }}
        />
      )}
    </>
  );
}
