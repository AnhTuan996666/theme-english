import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, SelectControl } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ALLOWED_FORMATS_NOT_LINK } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";
import {BaseLinkControl } from "../../components/control";
import { useSelect } from '@wordpress/data';


const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  ttl: "<strong>Case Studies</strong>",
  text: '<strong>See how VietIS is<br> transforming businesses with AI-Driven solutions.<br>Ready to be our next sucess story?</strong>',
  btn_view_text: "View Our Portfolio",
  btn_view_link: { url: "/case-study" },
  is_show_bg_solution: false,
  order: "DESC",
  number_post: 5,
  category: '',
  technology: ''
};

const itemsDefault = [];

const Control = function ({ props }) {
  const { attributes, setAttributes } = props;

  return (
    <>
      <InspectorControls key="settting">
        <PanelBody title="Mở rộng" initialOpen={true}>
          <div className="mb-3 horizontal-wrap">
            <h2 className="ttl">Chọn kiểu hiển thị:</h2>
            <SelectControl
              value={
                attributes?.data?.is_show_bg_solution
                  ? "inquiry"
                  : "none"
              }
              options={[
                { label: "Hiện thị mặc định", value: "none" },
                { label: "Hiển thị giao diện Solution", value: "inquiry" },
              ]}
              onChange={(value) => {
                setAttributes({
                  data: {
                    ...attributes.data,
                    is_show_bg_solution: value === "inquiry",
                  },
                });
              }}
            />
          </div>
        </PanelBody>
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

  const taxonomiesCategory = useSelect((select) =>
    select('core').getEntityRecords('taxonomy', 'work-category', { per_page: -1 })
  );
  
  const taxonomiesTechnology = useSelect((select) =>
    select('core').getEntityRecords('taxonomy', 'technology', { per_page: -1 })
  );

  let data = processConfigBlock({
    config: attributes?.config || {},
  });


  return (
    <Fragment>
      <div
        className={`block block-case-study block-case-study-admin ${attributes?.data?.is_show_bg_solution ? "case-study-solution" : ""}`}
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="row">
            <div className="col-4 left">
              <div className="title">
                <RichText
                  tagName="h3"
                  className="ttl fs-0"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.ttl || ""}
                  onChange={(value) => {
                    setAttributes({ data: { ...attributes?.data, ttl: value } });
                  }}
                  allowedFormats={ALLOWED_FORMATS_NOT_LINK}
                />
                <RichText
                  tagName="p"
                  className="text fs-4"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.text || ""}
                  onChange={(value) => {
                    setAttributes({ data: { ...attributes?.data, text: value } });
                  }}
                  allowedFormats={ALLOWED_FORMATS_NOT_LINK}
                />
              </div>
              <div className="d-flex flex-row-reverse align-items-center justify-content-end mt-3 box-view">
                <RichText
                  tagName="p"
                  className="text fs-4 btn btn-danger m-0 p-3"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.btn_view_text || ""}
                  onChange={(value) => {
                    setAttributes({ data: { ...attributes?.data, btn_view_text: value } });
                  }}
                  allowedFormats={ALLOWED_FORMATS_NOT_LINK}
                />

                <BaseLinkControl
                  value={attributes?.data?.btn_view_link || {}}
                  onChange={(value) => {
                    setAttributes({ data: { ...attributes?.data, btn_view_link: value } });
                  }}
                />
              </div>

            </div>
            <div className="col-8 position-relative mt-5">
              <SelectControl
                label="Thứ tự"
                className="form-control"
                value={attributes?.data?.order || "DESC"}
                options={[
                  { label: "Tăng dần", value: "ASC" },
                  { label: "Giảm dần", value: "DESC" },
                ]}
                onChange={(value) => {
                  setAttributes({
                    data: {
                      ...attributes.data,
                      order: value,
                    },
                  });
                }}
              />

              <SelectControl
                label="Số lượng hiện thị"
                className="form-control"
                value={attributes?.data?.number_post || 5}
                options={[
                  { label: "1", value: "1" },
                  { label: "2", value: "2" },
                  { label: "3", value: "3" },
                  { label: "4", value: "4" },
                  { label: "5", value: "5" },
                  { label: "6", value: "6" },
                  { label: "7", value: "7" },
                  { label: "1", value: "8" },
                  { label: "2", value: "9" },
                  { label: "3", value: "10" },
                ]}
                onChange={(value) => {
                  setAttributes({ 
                    data: {
                      ...attributes.data,
                      number_post: value,
                    }
                  });
                }}
              />

              <SelectControl
                label="Chọn taxonomy Category"
                className="form-control"
                value={attributes?.data?.category || ""}
                disabled={!!attributes?.data?.technology}
                options={[
                  { label: "Chọn danh mục", value: "" },
                  ...(Array.isArray(taxonomiesCategory) && taxonomiesCategory.length > 0
                    ? taxonomiesCategory.map((tax) => ({
                        label: tax.name,
                        value: tax.slug,
                      }))
                    : [{ label: "Không có dữ liệu", value: "no-data", disabled: true }]),
                ]}
                onChange={(value) =>
                  setAttributes({
                    data: {
                      ...attributes.data,
                      category: value,
                    },
                  })
                }
              />

              <SelectControl
                label="Chọn taxonomy Technology"
                className="form-control"
                value={attributes?.data?.technology || ""}
                disabled={!!attributes?.data?.category}
                options={[
                  { label: "Chọn danh mục", value: "" },
                  ...(Array.isArray(taxonomiesTechnology) && taxonomiesTechnology.length > 0
                    ? taxonomiesTechnology.map((tax) => ({
                        label: tax.name,
                        value: tax.slug,
                      }))
                    : [{ label: "Không có dữ liệu", value: "no-data", disabled: true }]),
                ]}
                onChange={(value) =>
                  setAttributes({
                    data: {
                      ...attributes.data,
                      technology: value,
                    },
                  })
                }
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
      }
    });
  }, []);

  return (
    <div {...useBlockProps()}>
      <Control props={props}></Control>
      <FragmentBlock props={props}></FragmentBlock>
    </div>
  );
}
