import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import {
  PanelBody,
  CheckboxControl 
} from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import {
  ConfigBlock,
  processConfigBlock,
  ProcessConfigVideo,
} from "../../components/config-block";
import {
  ImageVideoSingle,
  ImageVideoSelect,
} from "../../components/image-video-upload";
import {
  ALLOWED_FORMATS_DEFAULT,
  SHARING
} from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  title: '<strong>Sharing</strong>',
  facebook: true,
  twitter: true,
  pinterest: true,
  linkedin: true,
  reddit: false,
  whatsapp: false,
  telegram: false,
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
        className="block block-widget block-widget-sharing block-widget-sharing-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <RichText
            tagName="div"
            className="title"
            placeholder="Nhập nội dung..." 
            value={attributes?.data?.title || ""}
            onChange={(value) => {
              setAttributes({
                data: { ...attributes?.data, title: value },
              });
            }}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
          />
          <div className="row">
            {SHARING && SHARING.map((object, index) => {
              return (
                <div className="col-md-3 mb-3" key={index}>
                  <CheckboxControl
                    __nextHasNoMarginBottom
                    label={object.label}
                    checked={attributes?.data?.[object.value] || false}
                    onChange={(value) => {
                      setAttributes({
                        data: {
                         ...attributes?.data,
                          [object.value]: value,
                        },
                      });
                    }}
                  />
                </div>
              );
            })}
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
