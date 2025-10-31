import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
  InnerBlocks,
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

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  title_001: "<strong>Software Product Development Services</strong>",
  title_002: "<strong>by VIETIS</strong>",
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
      <div className="block block-information" style={data?.block || {}}>
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="wrap">
            <div className="text">
              <div className="title">
                <RichText
                  tagName="div"
                  className="ttl_001 fs-0"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.title_001 || ""}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, title_001: value },
                    });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
                <RichText
                  tagName="div"
                  className="ttl_002 fs-0"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.title_002 || ""}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, title_002: value },
                    });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
              </div>
            </div>
          </div>
          <div class="wrapper-item">
            <InnerBlocks
              allowedBlocks={[
                "core/paragraph",
                "core/heading",
                "core/image",
                "core/video",
                "core/list",
              ]}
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
