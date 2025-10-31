import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock } from "../../components/config-block";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  title: "<strong>Industries</strong>",
  desc: "",
};
const itemsDefault = [
  {
    title: "Android app",
    txt: "We use Clean Architecture approach to build reliable and extendable applications that solve business needs and that users fall in love with. Following Google design and UX guidelines we build the apps that are subsequently featured on Google Play.",
    tech_list: {
      value: [
        "Kotlin",
        "Room",
        "Coroutines/RxJava",
        "JUnit",
        "Dagger",
        "Clean Architecture",
        "Retrofit",
        "React.js",
      ],
    },
  },
  {
    title: "iOS app",
    txt: "We leverage MVC, MVVM, Redux and Reactive Programming approach to build a unique architecture solution, user-friendly app, and the best UX. Our approach means your app will be featured in the App Store.",
    tech_list: {
      value: [],
    },
  },
  {
    title: "Cross-platform app",
    txt: "Cross-platform development points to the process of creating an app that works on several platforms. This is done at Uptech by using a tool like Flutter, where the apps created can be deployed on both Android and iOS.",
    tech_list: {
      value: [],
    },
  },
];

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

  const { items } = attributes;

  const handleAdd = () => {
    let atts = [...attributes?.items];
    atts.push({
      link_buton: "#",
      title: "",
      txt: "",
      tech_list: {
        value: [],
      },
    });

    let index = atts.length - 1;
    setCurrentIndex(index);
    setAttributes({ items: atts });
  };

  const handleAddTech = (index) => {
    let atts = [...attributes?.items];
    let attsTechList = atts[index].tech_list.value;
    attsTechList.push("");

    setAttributes({ items: atts });
  };

  const handleDelete = (index) => {
    let atts = [...attributes?.items];
    atts.splice(index, 1);
    setAttributes({ items: atts });
  };

  const handleDeleteTech = (index, techIndex) => {
    let atts = [...attributes?.items];
    let attsTechList = atts[index].tech_list.value;
    attsTechList.splice(techIndex, 1);

    setAttributes({ items: atts });
  };

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleShowItem = (index) => {
    setCurrentIndex(index);
  };

  return (
    <Fragment>
      <div
        class="block block-industrie block-industrie-admin"
        style={data?.style_block || {}}
      >
        <div class="container">
          <div className="wrap">
            <div className="text">
              <div className="title">
                <RichText
                  tagName="div"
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
              <div className="desc">
                <RichText
                  tagName="div"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.desc || ""}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, desc: value },
                    });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
              </div>
            </div>
          </div>
          <div class="wrapper-item">
            <div className="item">
              <div className="left">
                {items &&
                  items.map((item, index) => {
                    return (
                      <div
                        onClick={() => handleShowItem(index)}
                        className="text"
                      >
                        <RichText
                          value={item?.title}
                          allowedFormats={ALLOWED_FORMATS_DEFAULT}
                          tagName="p"
                          className={`js-item-tabs txt ${
                            currentIndex === index ? "active" : ""
                          }`}
                          placeholder="Enter your title here"
                          keepPlaceholderOnFocus={true}
                          onChange={(value) => {
                            let atts = [...attributes?.items];
                            let new_title = { ...item, title: value };
                            atts[index] = new_title;
                            setAttributes({ items: atts });
                          }}
                        />
                        <div className="delete-area">
                          <button
                            onClick={() => handleDelete(index)}
                            className="admin-buttom-delete-item"
                          >
                            <span class="dashicons dashicons-no"></span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                <div className="item">
                  <button className="admin-buttom-add-item" onClick={handleAdd}>
                    <span class="dashicons dashicons-plus-alt"></span>
                  </button>
                </div>
              </div>

              <div className="right">
                {items &&
                  items.map((item, index) => {
                    return (
                      <div
                        className={`box ${
                          currentIndex === index ? "show" : "hide"
                        }`}
                        id={"js-show-item-" + (index + 1)}
                      >
                        <div className="block">
                          <RichText
                            value={item?.title}
                            allowedFormats={ALLOWED_FORMATS_DEFAULT}
                            tagName="h2"
                            id={"js-show-item" + (index + 1)}
                            className="ttl"
                            placeholder="Enter your title here"
                            keepPlaceholderOnFocus={true}
                            onChange={(value) => {
                              let atts = [...attributes?.items];
                              let new_title = { ...item, title: value };
                              atts[index] = new_title;
                              setAttributes({ items: atts });
                            }}
                          />
                        </div>
                        <div className="slug">
                          <RichText
                            value={item?.txt}
                            allowedFormats={ALLOWED_FORMATS_DEFAULT}
                            tagName="p"
                            className="txt all"
                            placeholder="Enter your text here"
                            keepPlaceholderOnFocus={true}
                            onChange={(value) => {
                              let atts = [...attributes?.items];
                              let new_title = { ...item, txt: value };
                              atts[index] = new_title;
                              setAttributes({ items: atts });
                            }}
                          />
                          <ul className="slug-list">
                            {item?.tech_list.value &&
                              item?.tech_list.value.map((tech, techIndex) => {
                                return (
                                  <>
                                    <li>
                                      <RichText
                                        tagName="span"
                                        value={tech}
                                        allowedFormats={ALLOWED_FORMATS_DEFAULT}
                                        placeholder="Nhập nội dung..."
                                        keepPlaceholderOnFocus={true}
                                        onChange={(value) => {
                                          let atts = [...attributes?.items];
                                          let techList =
                                            attributes?.items[index].tech_list
                                              .value;
                                          techList[techIndex] = value;
                                          atts[index].tech_list.value =
                                            techList;
                                          setAttributes({ items: atts });
                                        }}
                                      />
                                      <button
                                        onClick={() =>
                                          handleDeleteTech(index, techIndex)
                                        }
                                        className="admin-buttom-delete-item"
                                      >
                                        <span className="dashicons dashicons-no"></span>
                                      </button>
                                    </li>
                                  </>
                                );
                              })}
                            <button
                              className="admin-buttom-add-item"
                              onClick={() => handleAddTech(index)}
                            >
                              <span className="dashicons dashicons-plus-alt"></span>
                            </button>
                          </ul>
                        </div>
                      </div>
                    );
                  })}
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
