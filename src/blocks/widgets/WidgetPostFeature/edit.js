import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import {
  PanelBody,
  SelectControl,
  RangeControl,
} from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import {
  ConfigBlock,
  processConfigBlock,
  ProcessConfigVideo,
} from "../../components/config-block";
import {
  ALLOWED_FORMATS_DEFAULT,
  ORDER_BY,
  ORDER,
  BOOLEEN,
} from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  title: '<strong>Latest Post</strong>',
  orderby: "date",
  order: "DESC",
  posts_per_page: 6,
  post_type: '',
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
        className="block block-widget block-widget-categories block-widget-categories-admin"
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
            <div className="col-md-3 mb-3">
              <SelectControl
                label="ORDER BY"
                value={attributes?.data?.orderby}
                options={ORDER_BY}
                onChange={(value) => {
                  setAttributes({
                    data: { ...attributes?.data, orderby: value },
                  });
                }}
              />
            </div>
            {(attributes?.data?.orderby != 'rand') && (
              <div className="col-md-3 mb-3">
                <SelectControl
                  label="ORDER"
                  value={attributes?.data?.order}
                  options={ORDER}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, order: value },
                    });
                  }}
                />
              </div>
            )}
            <div className="col-md-6 mb-3">
              <RangeControl
                __nextHasNoMarginBottom
                __next40pxDefaultSize
                label="POSTS PER PAGE"
                value={ attributes?.data?.posts_per_page }
                onChange={(value) => {
                  setAttributes({
                    data: { ...attributes?.data, posts_per_page: value },
                  });
                }}
                min={ 1 }
                max={ 50 }
              />
            </div>
            <div className="col-md-3 mb-3">
              <SelectControl
                label="POST TYPES"
                value={attributes?.data?.post_type}
                options={[
                  {'label': 'Tự động hiển thị theo bài viết', 'value': ''},
                  ...variables.POST_TYPES
                ]}
                onChange={(value) => {
                  setAttributes({
                    data: { ...attributes?.data, post_type: value },
                  });
                }}
              />
            </div>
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
