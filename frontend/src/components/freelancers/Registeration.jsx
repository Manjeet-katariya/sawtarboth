import React, { useState, useEffect } from 'react';
import { Form, Input, Select, Button, Checkbox, Steps, message, InputNumber, Row, Col } from 'antd';
import { 
  UserOutlined, SolutionOutlined, FileDoneOutlined, 
  LeftOutlined, RightOutlined, CheckOutlined 
} from '@ant-design/icons';
import { apiService } from '../../manageApi/utils/custom.apiservice';

const { Option } = Select;
const { TextArea } = Input;
const { Step } = Steps;

// --- Mock Location Data for Cascading Selects ---
const locationData = {
  India: {
    Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
    Delhi: ['New Delhi', 'North Delhi', 'South Delhi'],
    Rajasthan: ['Jaipur', 'Udaipur', 'Jodhpur', 'Kota'],
    Karnataka: ['Bangalore', 'Mysore', 'Hubli']
  },
  USA: {
    California: ['Los Angeles', 'San Francisco', 'San Diego'],
    'New York': ['New York City', 'Buffalo', 'Albany'],
    Texas: ['Houston', 'Austin', 'Dallas']
  },
  UAE: {
    Dubai: ['Dubai Marina', 'Downtown', 'Jumeirah'],
    'Abu Dhabi': ['Al Ain', 'Yas Island']
  }
};

const Registration = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();
  
  // State for API Data
  const [availableServices, setAvailableServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // State for Cascading Location
  const [countries] = useState(Object.keys(locationData));
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  // Fetch Services on Mount
  useEffect(() => {
    const fetchServices = async () => {
      setLoadingServices(true);
      try {
        const response = await apiService.get('/freelancer/services?is_active=true');
          setAvailableServices(response.data);
     
      } catch (error) {
        console.error("Error fetching services:", error);
        message.error("Failed to load services");
      } finally {
        setLoadingServices(false);
      }
    };
    fetchServices();
  }, []);

  // Handle Location Changes
  const handleCountryChange = (value) => {
    setStates(Object.keys(locationData[value] || {}));
    setCities([]); // Reset cities
    form.setFieldsValue({ state: undefined, city: undefined }); // Reset form fields
  };

  const handleStateChange = (value) => {
    const selectedCountry = form.getFieldValue('country');
    const cityList = locationData[selectedCountry]?.[value] || [];
    setCities(cityList);
    form.setFieldsValue({ city: undefined });
  };

  // Step Navigation
  const next = async () => {
    try {
      // Validate only fields in the current step
      let fieldsToValidate = [];
      if (currentStep === 0) {
        fieldsToValidate = ['firstName', 'lastName', 'email', 'password', 'confirmPassword', 'countryCode', 'mobileNumber', 'country', 'state', 'city'];
      } else if (currentStep === 1) {
        fieldsToValidate = ['selectedServices', 'skills', 'experience', 'availability', 'hourlyRate'];
      }
      
      await form.validateFields(fieldsToValidate);
      setCurrentStep(currentStep + 1);
    } catch (error) {
      console.log('Validation Failed:', error);
    }
  };

  const prev = () => setCurrentStep(currentStep - 1);

  // Final Submission
  const onFinish = async (values) => {
    setSubmitting(true);
    
    // Construct Payload for /freelancer/b2c
    const payload = {
      email: values.email,
      password: values.password,
      confirm_password: values.confirmPassword,
      name: {
        first_name: values.firstName,
        last_name: values.lastName
      },
      mobile: {
        country_code: values.countryCode,
        number: values.mobileNumber
      },
      is_mobile_verified: true, 
      location: {
        city: values.city,
        state: values.state,
        country: values.country
      },
      professional: {
        experience_years: parseInt(values.experience) || 0,
        bio: values.bio,
        skills: values.skills, // Antd Select mode="tags" returns an array automatically
        availability: values.availability
      },
      // Map array of IDs to object array [{service: id}]
      services_offered: values.selectedServices.map(id => ({
        service: id
      })),
      social_links: {
        linkedin: values.linkedin,
        instagram: values.instagram,
        youtube: values.youtube,
        website: values.portfolio
      },
      languages: ["english"],
      meta: {
        agreed_to_terms: values.terms
      }
    };

    try {
      const response = await apiService.post('/freelancer/b2c', payload);
      message.success('Registration successful!');
      console.log('API Response:', response.data);
      form.resetFields();
      setCurrentStep(0);
    } catch (error) {
      console.error('Registration Error:', error);
      message.error(error.response?.data?.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side - Visual Sidebar */}
        <div 
          className="md:w-1/3 p-8 text-white flex flex-col justify-between"
          style={{ background: 'linear-gradient(135deg, #D26C44 0%, #8B3F2B 100%)' }}
        >
          <div>
            <h1 className="text-3xl font-bold mb-4">Join Our Network</h1>
            <p className="text-orange-100 mb-8">Create your freelancer profile in 3 simple steps.</p>
            
            {/* Custom Vertical Steps for Visual */}
            <Steps 
              direction="vertical" 
              current={currentStep} 
              className="custom-steps"
              items={[
                {
                  title: <span className="text-white font-semibold">Account Setup</span>,
                  description: <span className="text-orange-200 text-xs">Login & Location details</span>,
                  icon: <UserOutlined style={{ color: currentStep >= 0 ? '#D26C44' : 'white' }} />,
                },
                {
                  title: <span className="text-white font-semibold">Professional</span>,
                  description: <span className="text-orange-200 text-xs">Skills & Services</span>,
                  icon: <SolutionOutlined style={{ color: currentStep >= 1 ? '#D26C44' : 'white' }} />,
                },
                {
                  title: <span className="text-white font-semibold">Final Details</span>,
                  description: <span className="text-orange-200 text-xs">Bio & Socials</span>,
                  icon: <FileDoneOutlined style={{ color: currentStep >= 2 ? '#D26C44' : 'white' }} />,
                },
              ]}
            />
          </div>
          <div className="text-orange-100 text-sm mt-8">
            Already a member? <a href="/login" className="text-white font-bold underline">Sign in</a>
          </div>
        </div>

        {/* Right Side - Antd Form */}
        <div className="md:w-2/3 p-8 md:p-12 overflow-y-auto max-h-[90vh]">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Freelancer Registration</h2>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            scrollToFirstError
            size="large"
            initialValues={{
              countryCode: '+91',
              availability: 'Full-time'
            }}
          >
            {/* --- STEP 1: Account & Location --- */}
            <div className={currentStep === 0 ? 'block animate-fade-in' : 'hidden'}>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="firstName" label="First Name" rules={[{ required: true, message: 'Required' }]}>
                    <Input placeholder="John" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="lastName" label="Last Name" rules={[{ required: true, message: 'Required' }]}>
                    <Input placeholder="Doe" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item name="email" label="Email Address" rules={[{ required: true, type: 'email' }]}>
                <Input placeholder="john@example.com" />
              </Form.Item>

              <Row gutter={16}>
                <Col span={6}>
                  <Form.Item name="countryCode" label="Code">
                    <Select>
                      <Option value="+91">+91 (IND)</Option>
                      <Option value="+1">+1 (USA)</Option>
                      <Option value="+971">+971 (UAE)</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={18}>
                  <Form.Item name="mobileNumber" label="Mobile Number" rules={[{ required: true, message: 'Required' }]}>
                    <Input style={{ width: '100%' }} placeholder="9876543210" />
                  </Form.Item>
                </Col>
              </Row>

              <div className="bg-orange-50 p-4 rounded-lg mb-4 border border-orange-100">
                <h3 className="text-[#D26C44] font-medium mb-3">Location Details</h3>
                <Row gutter={16}>
                  <Col span={8}>
                    <Form.Item name="country" label="Country" rules={[{ required: true }]}>
                      <Select 
                        placeholder="Select Country" 
                        onChange={handleCountryChange}
                        showSearch
                      >
                        {countries.map(c => <Option key={c} value={c}>{c}</Option>)}
                      </Select>
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item name="state" label="State" rules={[{ required: true }]}>
                      <Select 
                        placeholder="Select State" 
                        onChange={handleStateChange}
                        disabled={!states.length}
                        showSearch
                      >
                         {states.map(s => <Option key={s} value={s}>{s}</Option>)}
                      </Select>
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item name="city" label="City" rules={[{ required: true }]}>
                      <Select 
                        placeholder="Select City" 
                        disabled={!cities.length}
                        showSearch
                      >
                         {cities.map(c => <Option key={c} value={c}>{c}</Option>)}
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>
              </div>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="password" label="Password" rules={[{ required: true, min: 8 }]}>
                    <Input.Password />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item 
                    name="confirmPassword" 
                    label="Confirm Password" 
                    dependencies={['password']}
                    rules={[
                      { required: true },
                      ({ getFieldValue }) => ({
                        validator(_, value) {
                          if (!value || getFieldValue('password') === value) {
                            return Promise.resolve();
                          }
                          return Promise.reject(new Error('Passwords do not match!'));
                        },
                      }),
                    ]}
                  >
                    <Input.Password />
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* --- STEP 2: Professional --- */}
            <div className={currentStep === 1 ? 'block animate-fade-in' : 'hidden'}>
              <Form.Item 
                name="selectedServices" 
                label="Services Offered" 
                rules={[{ required: true, message: 'Please select at least one service' }]}
              >
                <Select
                  mode="multiple"
                  placeholder="Select services you provide"
                  loading={loadingServices}
                  optionFilterProp="children"
                  style={{ width: '100%' }}
                >
                  {availableServices.map(service => (
                    <Option key={service._id} value={service._id}>{service.name}</Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item 
                name="skills" 
                label="Skills (Type and press enter)" 
                rules={[{ required: true, message: 'Please add your skills' }]}
              >
                <Select mode="tags" style={{ width: '100%' }} placeholder="e.g. React, Plumbing, Design" tokenSeparators={[',']} />
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="experience" label="Experience (Years)" rules={[{ required: true }]}>
                    <InputNumber min={0} max={50} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                   <Form.Item name="availability" label="Availability">
                    <Select>
                      <Option value="Full-time">Full-time</Option>
                      <Option value="Part-time">Part-time</Option>
                      <Option value="Hourly">Hourly</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* --- STEP 3: Socials & Bio --- */}
            <div className={currentStep === 2 ? 'block animate-fade-in' : 'hidden'}>
              <Form.Item name="portfolio" label="Portfolio / Website" rules={[{ type: 'url' }]}>
                <Input prefix={<span className="text-gray-400">https://</span>} placeholder="yourwebsite.com" />
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="linkedin" label="LinkedIn" rules={[{ type: 'url' }]}>
                    <Input placeholder="LinkedIn URL" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="instagram" label="Instagram" rules={[{ type: 'url' }]}>
                    <Input placeholder="Instagram URL" />
                  </Form.Item>
                </Col>
              </Row>
              
              <Form.Item name="youtube" label="YouTube Channel" rules={[{ type: 'url' }]}>
                 <Input placeholder="YouTube URL" />
              </Form.Item>

              <Form.Item name="bio" label="Professional Bio">
                <TextArea rows={4} placeholder="Tell clients about yourself..." showCount maxLength={500} />
              </Form.Item>

              <Form.Item 
                name="terms" 
                valuePropName="checked" 
                rules={[{ validator: (_, value) => value ? Promise.resolve() : Promise.reject(new Error('Should accept terms')) }]}
              >
                <Checkbox>I agree to the <span className="text-[#D26C44]">Terms & Conditions</span></Checkbox>
              </Form.Item>
            </div>

            {/* --- Navigation Buttons --- */}
            <div className="flex justify-between pt-6 border-t mt-6">
              {currentStep > 0 && (
                <Button onClick={prev} size="large" icon={<LeftOutlined />}>
                  Back
                </Button>
              )}
              
              {currentStep < 2 && (
                <Button 
                  type="primary" 
                  onClick={next} 
                  size="large" 
                  className="ml-auto bg-[#D26C44] hover:bg-[#8B3F2B] border-none"
                >
                  Next <RightOutlined />
                </Button>
              )}

              {currentStep === 2 && (
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  size="large" 
                  loading={submitting}
                  className="ml-auto bg-[#D26C44] hover:bg-[#8B3F2B] border-none"
                  icon={<CheckOutlined />}
                >
                  Register
                </Button>
              )}
            </div>
          </Form>
        </div>
      </div>

      {/* Override Antd Steps Colors via Global Styles for this component */}
      <style jsx global>{`
        .ant-steps-item-process .ant-steps-item-icon {
          background-color: #ffffff !important;
          border-color: #ffffff !important;
        }
        .ant-steps-item-process .ant-steps-item-icon > .ant-steps-icon {
          color: #D26C44 !important;
        }
        .ant-steps-item-wait .ant-steps-item-icon > .ant-steps-icon {
          color: white !important;
        }
        .ant-steps-item-finish .ant-steps-item-icon {
          background-color: transparent !important;
          border-color: white !important;
        }
        .ant-steps-item-finish .ant-steps-item-icon > .ant-steps-icon {
          color: white !important;
        }
      `}</style>
    </div>
  );
};

export default Registration;