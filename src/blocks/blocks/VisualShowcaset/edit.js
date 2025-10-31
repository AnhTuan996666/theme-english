import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import {
  ConfigBlock,
  processConfigBlock,
  ProcessConfigVideo,
} from "../../components/config-block";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";
import { ImageVideoSelect } from "../../components/image-video-upload";

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  title: "<strong>Visual Showcaset</strong>",
};
const itemsDefault = [];

const Control = function ({ props }) {
  const { attributes, setAttributes } = props;
  return (
    <>
      <InspectorControls key="settting">
        <PanelBody title="Block configuration" initialOpen={true}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>
      </InspectorControls>
    </>
  );
};

const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;
  let data = processConfigBlock({
    config: attributes?.config || {},
  });
  return (
    <Fragment>
      <div
        className="block block-visual-showcaset block-visual-showcaset-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="wrap">
            <div className="text">
              <div className="title">
                <RichText
                  tagName="div"
                  className="ttl fs-4"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.title || ""}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, title: value },
                    });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
              </div>
            </div>
          </div>
          <div className="image-video-list-item">
            <ImageVideoSelect
              multiple={true}
              items={attributes?.items || []}
              allowedTypes={["image"]}
              onChange={(media, item, index) => {
                let value = {
                  ...item,
                  id: media?.id,
                  url: media?.url,
                  alt: media?.title,
                  type: media?.type,
                  filename: media?.filename,
                  mime: media?.mime,
                };
                const newItems = [...attributes?.items];
                newItems[index] = value;
                setAttributes({ items: newItems });
              }}
              onAdd={(media) => {
                let values = [];
                media.map((item) => {
                  let value = {
                    id: item?.id,
                    url: item?.url,
                    alt: item?.title,
                    type: item?.type,
                    filename: item?.filename,
                    mime: item?.mime,
                  };
                  values.push(value);
                });
                let newItems = [...attributes?.items, ...values];
                setAttributes({ items: newItems });
              }}
              onDelete={(item, index) => {
                const newItems = attributes?.items.filter(
                  (item, i) => i != index
                );
                setAttributes({ items: newItems });
              }}
              setAttributes={setAttributes}
            />
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default function Edit(props) {
  const { attributes, setAttributes } = props;

  useEffect(() => {
    setDefaultAttributes({
      attributes,
      setAttributes,
      dataDefault: {
        config: configDefault,
        slider: sliderDefault,
        data: dataDefault,
        items: itemsDefault,
      },
    });
  }, []);

  return (
    <div {...useBlockProps()}>
      <Control props={props}></Control>
      <FragmentBlock props={props}></FragmentBlock>
    </div>
  );
}
