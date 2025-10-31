import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ImageVideoSingle, ImageVideoSelect } from "../../components/image-video-upload";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";

const configDefault = {
  backgroundType: 'color',
  backgroundColor: 'linear-gradient(113.18deg, #3A5A98 54.57%, #9A3455 91.19%, #CA2033 109.78%)',
  borderRadius: {"top":"27px","right":"27px","bottom":"27px","left":"27px"},
};
const sliderDefault = {};
const dataDefault = {
  title: '<strong>Get In Touch</strong>',
  desc: '<strong>Connect with us today to explore how<br />we can innovate and grow toghether</strong>',
  label: {
    first_name: 'First Name',
    last_name: 'Last Name',
    email: 'Email',
    phone: 'Phone',
    message: 'Message',
    agree: 'You agree to our privacy policy',
    button: 'SEND MESSAGE',
  },
  placeholder: {
    first_name: 'Enter your first name',
    last_name: 'Enter your last name',
    email: 'Enter your email address',
    phone: 'Enter your phone number',
    message: 'Type your message here...'
  }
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
      <div className="block block-contact block-contact-admin">
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="wrap">
            <div className="background" style={data?.block || {}}></div>
            <div className="wrapper-item">
              <div className="item left">
                <RichText
                  tagName="div"
                  className="ttl fs-0"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.title || ""}
                  onChange={(value) => {
                    setAttributes({ data: { ...attributes?.data, title: value } });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
                <RichText
                  tagName="div"
                  className="txt fs-4"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.desc || ""}
                  onChange={(value) => {
                    setAttributes({ data: { ...attributes?.data, desc: value } });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
              </div>
              <div className="item right">
                <div className="row">
                  <div className="col-6">
                    <div className="mb-3">
                      <label className="form-label">
                        <RichText
                          tagName="span"
                          placeholder="Nhập nội dung..."
                          value={attributes?.data?.label?.first_name || ""}
                          onChange={(value) => {
                            let label = {...attributes?.data?.label, first_name: value};
                            setAttributes({ data: { ...attributes?.data, label: label } });
                          }}
                          allowedFormats={ALLOWED_FORMATS_DEFAULT}
                        />
                        <span class="required">*</span>
                      </label>
                      <RichText
                        tagName="div"
                        className="form-control"
                        placeholder="placeholder..."
                        value={attributes?.data?.placeholder?.first_name || ""}
                        onChange={(value) => {
                          let placeholder = {...attributes?.data?.placeholder, first_name: value};
                          setAttributes({ data: { ...attributes?.data, placeholder: placeholder } });
                        }}
                        allowedFormats={[]}
                      />
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="mb-3">
                      <label class="form-label">
                        <RichText
                          tagName="span"
                          placeholder="Nhập nội dung..."
                          value={attributes?.data?.label?.last_name || ""}
                          onChange={(value) => {
                            let label = {...attributes?.data?.label, last_name: value};
                            setAttributes({ data: { ...attributes?.data, label: label } });
                          }}
                          allowedFormats={ALLOWED_FORMATS_DEFAULT}
                        />
                        <span class="required">*</span>
                      </label>
                      <RichText
                        tagName="div"
                        className="form-control"
                        placeholder="placeholder..."
                        value={attributes?.data?.placeholder?.last_name || ""}
                        onChange={(value) => {
                          let placeholder = {...attributes?.data?.placeholder, last_name: value};
                          setAttributes({ data: { ...attributes?.data, placeholder: placeholder } });
                        }}
                        allowedFormats={[]}
                      />
                    </div>
                  </div>
                </div>
                <div class="mb-3">
                  <label class="form-label">
                    <RichText
                      tagName="span"
                      placeholder="Nhập nội dung..."
                      value={attributes?.data?.label?.email || ""}
                      onChange={(value) => {
                        let label = {...attributes?.data?.label, email: value};
                        setAttributes({ data: { ...attributes?.data, label: label } });
                      }}
                      allowedFormats={ALLOWED_FORMATS_DEFAULT}
                    />
                    <span class="required">*</span>
                  </label>
                  <RichText
                    tagName="div"
                    className="form-control"
                    placeholder="placeholder..."
                    value={attributes?.data?.placeholder?.email || ""}
                    onChange={(value) => {
                      let placeholder = {...attributes?.data?.placeholder, email: value};
                      setAttributes({ data: { ...attributes?.data, placeholder: placeholder } });
                    }}
                    allowedFormats={[]}
                  />
                </div>
                <div class="mb-3">
                  <label class="form-label">
                    <RichText
                      tagName="span"
                      placeholder="Nhập nội dung..."
                      value={attributes?.data?.label?.phone || ""}
                      onChange={(value) => {
                        let label = {...attributes?.data?.label, phone: value};
                        setAttributes({ data: { ...attributes?.data, label: label } });
                      }}
                      allowedFormats={ALLOWED_FORMATS_DEFAULT}
                    />
                    <span class="required">*</span>
                  </label>
                  <div class="input-group countries">
                    <RichText
                      tagName="div"
                      className="form-control"
                      placeholder="placeholder..."
                      value={attributes?.data?.placeholder?.phone || ""}
                      onChange={(value) => {
                        let placeholder = {...attributes?.data?.placeholder, phone: value};
                        setAttributes({ data: { ...attributes?.data, placeholder: placeholder } });
                      }}
                      allowedFormats={[]}
                    />
                  </div>
                </div>
                <div class="mb-3">
                  <label class="form-label">
                    <RichText
                      tagName="span"
                      placeholder="Nhập nội dung..."
                      value={attributes?.data?.label?.message || ""}
                      onChange={(value) => {
                        let label = {...attributes?.data?.label, message: value};
                        setAttributes({ data: { ...attributes?.data, label: label } });
                      }}
                      allowedFormats={ALLOWED_FORMATS_DEFAULT}
                    />
                    <span class="required">*</span>
                  </label>
                  <RichText
                    tagName="div"
                    className="form-control"
                    placeholder="placeholder..."
                    value={attributes?.data?.placeholder?.message || ""}
                    onChange={(value) => {
                      let placeholder = {...attributes?.data?.placeholder, message: value};
                      setAttributes({ data: { ...attributes?.data, placeholder: placeholder } });
                    }}
                    allowedFormats={[]}
                  />
                </div>
                <div class="mb-3">
                  <div class="form-check">
                    <div className="form-check-input" />
                    <RichText
                      tagName="label"
                      className="form-check-label"
                      placeholder="Nhập nội dung..."
                      value={attributes?.data?.label?.agree || ""}
                      onChange={(value) => {
                        let label = {...attributes?.data?.label, agree: value};
                        setAttributes({ data: { ...attributes?.data, label: label } });
                      }}
                      allowedFormats={ALLOWED_FORMATS_DEFAULT}
                    />
                  </div>
                </div>
                <div>
                  <RichText
                    tagName="div"
                    className="btn btn-danger js-button"
                    placeholder="Nhập nội dung..."
                    value={attributes?.data?.label?.button || ""}
                    onChange={(value) => {
                      let label = {...attributes?.data?.label, button: value};
                      setAttributes({ data: { ...attributes?.data, label: label } });
                    }}
                    allowedFormats={[]}
                  />
                </div>
              </div>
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
