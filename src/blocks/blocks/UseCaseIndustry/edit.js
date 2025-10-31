import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ConfigBlock, processConfigBlock } from "../../components/config-block";
import { setDefaultAttributes } from "../../helpers/functions";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";

const dataDefault = {
  title: 'V-Collab <strong>Use Cases by Industry</strong>',
  tableHeaders: ['Use Case', 'Key Benefits', 'Application']
};

const industriesDefault = [
  {
    name: '<strong>Education</strong>',
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/v-collab/ico-industry-001.svg',
    cases: [
      {
        useCase: '<strong>Virtual Classroom & Training</strong>',
        benefits: 'Interactive learning, real-time engagement',
        application: '<strong>AI-powered training modules</strong>'
      },
      {
        useCase: '<strong>AI-Powered Learning Analytics</strong>',
        benefits: 'Personalized learning paths',
        application: '<strong>Teachers track student progress</strong>'
      },
      {
        useCase: '<strong>Research Collaboration</strong>',
        benefits: 'Secure data sharing, real-time co-editing',
        application: '<strong>AI helps in academic research projects</strong>'
      }
    ]
  },
  {
    name: '<strong>Healthcare</strong>',
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/v-collab/ico-industry-002.svg',
    cases: [
      {
        useCase: '<strong>Telemedicine Collaboration</strong>',
        benefits: 'Secure data sharing, remote consultations',
        application: '<strong>Doctor-patient virtual sessions</strong>'
      },
      {
        useCase: '<strong>AI-Driven Medical Training</strong>',
        benefits: 'Hands-on learning for doctors & nurses',
        application: '<strong>Simulated surgeries & diagnostics</strong>'
      },
      {
        useCase: '<strong>Patient Case Management</strong>',
        benefits: 'Centralized data, better diagnosis',
        application: '<strong>AI suggests treatment plans</strong>'
      }
    ]
  },
  {
    name: '<strong>Retail & E-Commerce</strong>',
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/v-collab/ico-industry-003.svg',
    cases: [
      {
        useCase: '<strong>AI-Driven Customer Engagement</strong>',
        benefits: 'Personalization, increased sales conversion',
        application: '<strong>AI-powered virtual shopping assistant</strong>'
      },
      {
        useCase: '<strong>Supply Chain & Vendor Collaboration</strong>',
        benefits: 'Better logistics, reduced stock shortages',
        application: '<strong>AI predicts demand & optimizes supply</strong>'
      },
      {
        useCase: '<strong>Customer Service AI Chatbot</strong>',
        benefits: 'Faster response time, improved satisfaction',
        application: '<strong>AI automates product recommendations</strong>'
      }
    ]
  },
  {
    name: '<strong>Manufacturing</strong>',
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/v-collab/ico-industry-004.svg',
    cases: [
      {
        useCase: '<strong>Digital Twin Collaboration</strong>',
        benefits: 'Faster prototyping, cost reduction',
        application: '<strong>AI-assisted product development</strong>'
      },
      {
        useCase: '<strong>AI-Powered Quality Control</strong>',
        benefits: 'Detects defects, reduces errors',
        application: '<strong>Automated visual inspections</strong>'
      },
      {
        useCase: '<strong>Supply Chain Optimization</strong>',
        benefits: 'Streamlined production, reduced costs',
        application: '<strong>AI forecasts inventory needs</strong>'
      }
    ]
  }
];

const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;

  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });

  return (
    <Fragment>
      <InspectorControls>
        <PanelBody title={__("Block configuration", "vietis")} initialOpen={true}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>
      </InspectorControls>

      <div className="block block-case-use-industry" style={blockData?.block}>
        <div className="container">
          <div className="industry-label">Industry</div>
          <RichText
            tagName="h2"
            className="block-title"
            data-aos="fade-up"
            data-aos-duration="400"
            value={attributes?.data?.title || ''}
            onChange={(value) => {
              setAttributes({ data: { ...attributes?.data, title: value } });
            }}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
          />

          <div className="case-use-tabs row">
            <div className="col-12 col-lg-4">
              <ul className="nav nav-tabs" role="tablist">
                {attributes?.industries?.map((industry, index) => (
                  <li className="nav-item" role="presentation" key={index}>
                    <button
                      className={`nav-link ${(index === 0) ? 'active' : ''}`}
                      data-bs-toggle="tab"
                      data-bs-target={`#use-case-tab-${index}`}
                      type="button"
                      role="tab"
                    >
                      {industry.icon && <img src={industry.icon} alt="industry-icon" />}
                      <RichText
                        tagName="span"
                        className="nav-link-text"
                        value={industry.name}
                        onChange={(value) => {
                          const newIndustries = [...attributes.industries];
                          newIndustries[index].name = value;
                          setAttributes({ industries: newIndustries });
                        }}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-12 col-lg-8">
              <div className="tab-content">
                {attributes?.industries?.map((industry, index) => (
                  <div
                    className={`tab-pane fade ${(index === 0) ? 'show active' : ''}`}
                    id={`use-case-tab-${index}`}
                    role="tabpanel"
                    key={index}
                  >
                    <RichText
                      tagName="div"
                      className="table-title"
                      value={industry.name}
                      onChange={(value) => {
                        const newIndustries = [...attributes.industries];
                        newIndustries[index].name = value;
                        setAttributes({ industries: newIndustries });
                      }}
                    />
                    <div className="table-responsive">
                      <table className="table">
                        <thead>
                          <tr>
                            {attributes?.data?.tableHeaders?.map((header, headerIndex) => (
                              <th key={headerIndex}>
                                <RichText
                                  value={header}
                                  onChange={(value) => {
                                    const newHeaders = [...attributes.data.tableHeaders];
                                    newHeaders[headerIndex] = value;
                                    setAttributes({ 
                                      data: { 
                                        ...attributes.data, 
                                        tableHeaders: newHeaders 
                                      } 
                                    });
                                  }}
                                />
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {industry.cases.map((item, caseIndex) => (
                            <tr key={caseIndex}>
                              <td>
                                <RichText
                                  value={item.useCase}
                                  onChange={(value) => {
                                    const newIndustries = [...attributes.industries];
                                    newIndustries[index].cases[caseIndex].useCase = value;
                                    setAttributes({ industries: newIndustries });
                                  }}
                                />
                              </td>
                              <td>
                                <div className="benefit-content">
                                  <span className="check-icon">
                                    <img src={variables.RESOURCE_HOST + '/assets/img/web/svg/ico-check.svg'} alt="check" />
                                  </span>
                                  <RichText
                                    value={item.benefits}
                                    onChange={(value) => {
                                      const newIndustries = [...attributes.industries];
                                      newIndustries[index].cases[caseIndex].benefits = value;
                                      setAttributes({ industries: newIndustries });
                                    }}
                                  />
                                </div>
                              </td>
                              <td>
                                <RichText
                                  value={item.application}
                                  onChange={(value) => {
                                    const newIndustries = [...attributes.industries];
                                    newIndustries[index].cases[caseIndex].application = value;
                                    setAttributes({ industries: newIndustries });
                                  }}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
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
        data: dataDefault,
        industries: industriesDefault,
      }
    });
  }, []);

  return (
    <div {...useBlockProps()}>
      <FragmentBlock props={props} />
    </div>
  );
} 