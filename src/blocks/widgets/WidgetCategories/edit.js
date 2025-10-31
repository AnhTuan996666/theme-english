import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import {
  PanelBody,
  SelectControl
} from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import {
  ConfigBlock,
  processConfigBlock,
  ProcessConfigVideo,
} from "../../components/config-block";
import {
  ALLOWED_FORMATS_DEFAULT,
  ORDER_BY_TERM,
  ORDER,
  BOOLEEN
} from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  title: '<strong>Categories</strong>',
  taxonomy: "",
  orderby: "title",
  order: "ASC",
  show_count: 1,
  show_only_top_level: 1,
  show_empty: 1,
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
                label="TAXONOMY"
                value={attributes?.data?.taxonomy}
                options={[
                  {'label': 'Tự động hiển thị theo bài viết', 'value': ''},
                  ...variables.TAXONOMIES
                ]}
                onChange={(value) => {
                  setAttributes({
                    data: { ...attributes?.data, taxonomy: value },
                  });
                }}
              />
            </div>
            <div className="col-md-3 mb-3">
              <SelectControl
                label="ORDER BY"
                value={attributes?.data?.orderby}
                options={ORDER_BY_TERM}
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
            <div className="col-md-3 mb-3">
              <SelectControl
                label="SHOW COUNT"
                value={attributes?.data?.show_count}
                options={BOOLEEN}
                onChange={(value) => {
                  setAttributes({
                    data: { ...attributes?.data, show_count: value },
                  });
                }}
              />
            </div>
            <div className="col-md-3 mb-3">
              <SelectControl
                label="SHOW ONLY TOP LEVEL"
                value={attributes?.data?.show_only_top_level}
                options={BOOLEEN}
                onChange={(value) => {
                  setAttributes({
                    data: { ...attributes?.data, show_only_top_level: value },
                  });
                }}
              />
            </div>
            <div className="col-md-3 mb-3">
              <SelectControl
                label="SHOW EMPTY"
                value={attributes?.data?.show_empty}
                options={BOOLEEN}
                onChange={(value) => {
                  setAttributes({
                    data: { ...attributes?.data, show_empty: value },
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
