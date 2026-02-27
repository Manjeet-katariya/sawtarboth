import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { apiService } from "../../../../../../manageApi/utils/custom.apiservice"; // Adjust path
import { showToast } from "../../../../../../manageApi/utils/toast"; // Adjust path
import {
  Form,
  Input,
  Button,
  Card,
  Row,
  Col,
  Select,
  InputNumber,
  Upload,
  Avatar,
  Tag,
  Typography,
  Switch,
  Spin,
  Tabs,
  Table,
  Alert,
  Divider
} from "antd";
import {
  UserOutlined,
  SaveOutlined,
  PlusOutlined,
  DeleteOutlined,
  UploadOutlined,
  EnvironmentOutlined,
  SolutionOutlined,
  DollarCircleOutlined,
  ToolFilled,
  FileTextOutlined,
  CameraOutlined,
  CreditCardOutlined,
  CheckCircleOutlined,
  SyncOutlined
} from "@ant-design/icons";

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;
const { TabPane } = Tabs;

const unitOptions = [
  { label: "Per Hour", value: "per hour" },
  { label: "Per Sq. Ft", value: "per sq.ft" },
  { label: "Per Sq. Meter", value: "per sq.m" },
  { label: "Fixed Price", value: "fixed" },
  { label: "Per Day", value: "per day" },
  { label: "Per Visit", value: "per visit" }
];

const UpdateFreelancerProfile = () => {
  const [form] = Form.useForm();
  
  // State
  const [freelancer, setFreelancer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [rateLoading, setRateLoading] = useState(false);
  
  // Master Data State
  const [masterServices, setMasterServices] = useState([]); // All available services from DB
  const [currencies, setCurrencies] = useState([]);
  
  // Local edits for Rate Card (Price/Unit)
  const [rateCardValues, setRateCardValues] = useState({}); 

  // File States
  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [fileList, setFileList] = useState({
    resume: [],
    identityProof: [],
    addressProof: [],
    certificate: [],
    portfolio: []
  });

  const [activeTab, setActiveTab] = useState("basic");

  // Initial Data Fetch
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // 1. Fetch Profile
        const profileRes = await apiService.get("/freelancer/b2c/profile");
        
        // 2. Fetch Master Services (for the Add Service dropdown)
        const servicesRes = await apiService.get("/freelancer/services?is_active=true");
        
        // 3. Fetch Currencies
        const currencyRes = await apiService.get("/setting/currency");

        if (profileRes.success) {
          const data = profileRes.freelancer;
          setFreelancer(data);
          
          // Populate Form
          const formValues = formatFormData(data);
          form.setFieldsValue(formValues);

          // Set Profile Image Preview
          if (data.profile_image) {
            setPreviewImage(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/${data.profile_image}`);
          }

          // Populate Rate Card Local State
          const initialRates = {};
          if (data.services_offered) {
            data.services_offered.forEach(item => {
              // Key by the MASTER SERVICE ID because that's what the controller expects
              const serviceId = item.service?._id || item.service; 
              initialRates[serviceId] = {
                price_range: item.price_range || "",
                unit: item.unit || "per hour",
                description: item.description || ""
              };
            });
          }
          setRateCardValues(initialRates);
        }

        if (servicesRes.success) setMasterServices(servicesRes.data || []);
        if (currencyRes.success) setCurrencies(currencyRes.currencies || []);

      } catch (error) {
        console.error("Fetch error:", error);
        showToast("Failed to load profile", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [form]);

  // --- Helpers ---

  const formatFormData = (data) => {
    if (!data) return {};
    return {
      firstName: data.name?.first_name || "",
      lastName: data.name?.last_name || "",
      countryCode: data.mobile?.country_code || "+91",
      mobile: data.mobile?.number || "",
      languages: data.languages || [],
      
      // Professional
      experienceYears: data.professional?.experience_years || 0,
      availability: data.professional?.availability || "Full-time",
      bio: data.professional?.bio || "",
      skills: data.professional?.skills || [],

      // Location
      city: data.location?.city || "",
      state: data.location?.state || "",
      country: data.location?.country || "",
      po_box: data.location?.po_box || "",

      // Payment
      preferredMethod: data.payment?.preferred_method || "Cash",
      preferredCurrency: data.payment?.preferred_currency?._id || data.payment?.preferred_currency,
      gstNumber: data.payment?.vat_number || "",

      // Services (Mapped for Form.List)
      services: data.services_offered?.map(s => ({
        serviceId: s.service?._id || s.service, // Master Service ID
        description: s.description,
        isActive: s.is_active
      })) || []
    };
  };

  // --- Rate Card Handlers ---

  const handleRateInputChange = (serviceId, field, value) => {
    setRateCardValues(prev => ({
      ...prev,
      [serviceId]: { 
        ...prev[serviceId], 
        [field]: value 
      }
    }));
  };

  // Calls PUT /freelancer/rate-card
  const updateSingleRateCard = async (serviceId) => {
    try {
      setRateLoading(true);
      const values = rateCardValues[serviceId];
      
      if (!values?.price_range) {
        showToast("Price range is required", "warning");
        return;
      }

      const payload = {
        serviceId: serviceId, // Controller expects Master Service ID
        price_range: values.price_range,
        unit: values.unit,
        description: values.description
      };

      const res = await apiService.put('/freelancer/b2c/rate-card', payload);

      if (res.success) {
        showToast("Rate card updated!", "success");
        // Update local freelancer state to reflect change without full refetch
        setFreelancer(prev => {
           const updatedServices = prev.services_offered.map(s => {
             const currentId = s.service?._id || s.service;
             if(currentId === serviceId) {
               return { ...s, ...payload };
             }
             return s;
           });
           return { ...prev, services_offered: updatedServices };
        });
      } else {
        showToast(res.message, "error");
      }
    } catch (error) {
      console.error(error);
      showToast("Update failed", "error");
    } finally {
      setRateLoading(false);
    }
  };

  // --- Main Profile Update Handler ---

  const onFinish = async (values) => {
    try {
      setSaving(true);
      const formData = new FormData();

      // 1. Nested Objects (Stringified for Controller)
      const name = { first_name: values.firstName, last_name: values.lastName };
      const mobile = { country_code: values.countryCode, number: values.mobile };
      
      const professional = {
        experience_years: values.experienceYears,
        availability: values.availability,
        bio: values.bio,
        skills: values.skills // Antd Select mode="tags" returns array
      };

      const location = {
        city: values.city,
        state: values.state,
        country: values.country,
        po_box: values.po_box
      };

      const payment = {
        preferred_method: values.preferredMethod,
        preferred_currency: values.preferredCurrency,
        vat_number: values.gstNumber
      };

      formData.append('name', JSON.stringify(name));
      formData.append('mobile', JSON.stringify(mobile));
      formData.append('professional', JSON.stringify(professional));
      formData.append('location', JSON.stringify(location));
      formData.append('payment', JSON.stringify(payment));

      // 2. Languages
      if (values.languages) {
        formData.append('languages', JSON.stringify(values.languages));
      }

      // 3. Services Offered (Merge Form Data with Rate Card Data)
      if (values.services) {
        const servicesData = values.services.map(s => {
          const rateData = rateCardValues[s.serviceId] || {};
          return {
            service: s.serviceId,
            description: s.description || rateData.description,
            price_range: rateData.price_range || "", // Preserve rate card data if exists
            unit: rateData.unit || "per hour",
            is_active: s.isActive
          };
        });
        formData.append('services_offered', JSON.stringify(servicesData));
      }

      // 4. Files
      if (profileImage) formData.append('profile_image', profileImage);
      if (fileList.resume[0]) formData.append('resume', fileList.resume[0].originFileObj);
      if (fileList.identityProof[0]) formData.append('identityProof', fileList.identityProof[0].originFileObj);
      if (fileList.addressProof[0]) formData.append('addressProof', fileList.addressProof[0].originFileObj);
      if (fileList.certificate[0]) formData.append('certificate', fileList.certificate[0].originFileObj);

      // API Call
      const res = await apiService.put("/freelancer/b2c/profile", formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.success) {
        showToast("Profile saved successfully!", "success");
        setFreelancer(res.freelancer);
        // Clean up file inputs
        setProfileImage(null);
        setFileList({ resume: [], identityProof: [], addressProof: [], certificate: [], portfolio: [] });
      } else {
        showToast(res.message || "Failed to save", "error");
      }

    } catch (error) {
      console.error("Save error:", error);
      showToast("Something went wrong", "error");
    } finally {
      setSaving(false);
    }
  };

  // --- UI Components ---

  const rateCardColumns = [
    {
      title: 'Service Name',
      key: 'name',
      width: 200,
      render: (_, record) => {
        const serviceId = record.service?._id || record.service;
        const masterSvc = masterServices.find(m => m._id === serviceId);
        return <Text strong>{masterSvc?.name || record.service?.name || "Unknown Service"}</Text>;
      }
    },
    {
      title: 'Price Range',
      key: 'price',
      width: 150,
      render: (_, record) => {
        const serviceId = record.service?._id || record.service;
        return (
          <Input 
            placeholder="e.g. 50-100"
            value={rateCardValues[serviceId]?.price_range || ""}
            onChange={(e) => handleRateInputChange(serviceId, 'price_range', e.target.value)}
          />
        );
      }
    },
    {
      title: 'Unit',
      key: 'unit',
      width: 150,
      render: (_, record) => {
        const serviceId = record.service?._id || record.service;
        return (
          <Select 
            value={rateCardValues[serviceId]?.unit || "per hour"}
            onChange={(val) => handleRateInputChange(serviceId, 'unit', val)}
            style={{ width: '100%' }}
          >
            {unitOptions.map(u => <Option key={u.value} value={u.value}>{u.label}</Option>)}
          </Select>
        );
      }
    },
    {
      title: 'Action',
      key: 'action',
      width: 100,
      render: (_, record) => {
        const serviceId = record.service?._id || record.service;
        return (
          <Button 
            type="primary" 
            ghost 
            size="small"
            loading={rateLoading}
            onClick={() => updateSingleRateCard(serviceId)}
          >
            Update
          </Button>
        );
      }
    }
  ];

  // File Change Handlers
  const handleProfileImageChange = ({ file }) => {
    setProfileImage(file);
    setPreviewImage(URL.createObjectURL(file));
    return false; // Prevent auto upload
  };

  const handleDocChange = (info, type) => {
    let newFileList = [...info.fileList];
    newFileList = newFileList.slice(-1);
    setFileList(prev => ({ ...prev, [type]: newFileList }));
  };

  if (loading) return <Spin size="large" className="flex justify-center mt-20" />;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Card */}
        <Card className="mb-6 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar 
                  size={100} 
                  src={previewImage} 
                  icon={<UserOutlined />} 
                  className="border-2 border-gray-100"
                />
                <Upload 
                  showUploadList={false} 
                  beforeUpload={() => false} 
                  onChange={handleProfileImageChange}
                  className="absolute bottom-0 right-0"
                >
                  <Button type="primary" shape="circle" icon={<CameraOutlined />} size="small" />
                </Upload>
              </div>
              <div>
                <Title level={2} className="m-0">{freelancer?.name?.first_name} {freelancer?.name?.last_name}</Title>
                <div className="flex gap-2 mt-2">
                   <Tag color={freelancer?.onboarding_status === 'approved' ? 'green' : 'orange'}>
                     {freelancer?.onboarding_status?.toUpperCase()}
                   </Tag>
                   <Tag color="blue">{freelancer?.professional?.experience_years} Years Exp.</Tag>
                </div>
              </div>
            </div>
            <Button 
              type="primary" 
              icon={<SaveOutlined />} 
              size="large" 
              loading={saving}
              onClick={form.submit}
            >
              Save Changes
            </Button>
          </div>
        </Card>

        {/* Main Form */}
        <Form form={form} layout="vertical" onFinish={onFinish} size="large">
          <Tabs 
            activeKey={activeTab} 
            onChange={setActiveTab} 
            type="card" 
            className="bg-white p-4 rounded shadow-sm"
          >
            
            {/* 1. Basic Info */}
            <TabPane tab={<span><UserOutlined /> Basic Info</span>} key="basic">
              <Row gutter={[24, 16]}>
                <Col span={12}><Form.Item name="firstName" label="First Name" rules={[{required:true}]}><Input/></Form.Item></Col>
                <Col span={12}><Form.Item name="lastName" label="Last Name" rules={[{required:true}]}><Input/></Form.Item></Col>
                <Col span={12}>
                  <Form.Item label="Mobile">
                    <Input.Group compact>
                      <Form.Item name="countryCode" noStyle><Input style={{ width: '25%' }} disabled /></Form.Item>
                      <Form.Item name="mobile" noStyle><Input style={{ width: '75%' }} disabled /></Form.Item>
                    </Input.Group>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="languages" label="Languages">
                    <Select mode="multiple">
                      <Option value="english">English</Option>
                      <Option value="hindi">Hindi</Option>
                      <Option value="arabic">Arabic</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </TabPane>

            {/* 2. Professional */}
            <TabPane tab={<span><SolutionOutlined /> Professional</span>} key="professional">
              <Row gutter={[24, 16]}>
                <Col span={12}><Form.Item name="experienceYears" label="Years of Experience"><InputNumber className="w-full" min={0} /></Form.Item></Col>
                <Col span={12}>
                  <Form.Item name="availability" label="Availability">
                    <Select>
                      <Option value="Full-time">Full-time</Option>
                      <Option value="Part-time">Part-time</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item name="skills" label="Skills">
                    <Select mode="tags" placeholder="Type and enter to add skills" tokenSeparators={[',']} />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item name="bio" label="Bio" rules={[{required:true}]}>
                    <TextArea rows={4} showCount maxLength={500} />
                  </Form.Item>
                </Col>
              </Row>
            </TabPane>

            {/* 3. Services (Add/Remove) */}
            <TabPane tab={<span><ToolFilled /> Services</span>} key="services">
              <div className="mb-4 bg-blue-50 p-3 rounded">
                <Text type="secondary">Manage the services you provide. Use the "Rate Card" tab to set prices.</Text>
              </div>
              <Form.List name="services">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <Card key={key} size="small" className="mb-4 bg-gray-50 border-gray-200"
                        extra={<Button danger type="text" icon={<DeleteOutlined />} onClick={() => remove(name)} />}
                      >
                        <Row gutter={[16, 16]}>
                          <Col span={12}>
                            <Form.Item
                              {...restField}
                              name={[name, 'serviceId']}
                              label="Service"
                              rules={[{ required: true, message: 'Missing service' }]}
                            >
                              <Select placeholder="Select a service" showSearch optionFilterProp="children">
                                {masterServices.map(s => (
                                  <Option key={s._id} value={s._id}>{s.name}</Option>
                                ))}
                              </Select>
                            </Form.Item>
                          </Col>
                          <Col span={8}>
                             <Form.Item {...restField} name={[name, 'isActive']} label="Status" valuePropName="checked" initialValue={true}>
                               <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
                             </Form.Item>
                          </Col>
                          <Col span={24}>
                            <Form.Item {...restField} name={[name, 'description']} label="Description">
                              <TextArea rows={2} placeholder="Describe your expertise in this service" />
                            </Form.Item>
                          </Col>
                        </Row>
                      </Card>
                    ))}
                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                      Add Service
                    </Button>
                  </>
                )}
              </Form.List>
            </TabPane>

            {/* 4. Rate Card Table */}
            <TabPane tab={<span><CreditCardOutlined /> Rate Card</span>} key="rate-card">
              <Table 
                dataSource={freelancer?.services_offered || []}
                columns={rateCardColumns}
                rowKey={(record) => record.service?._id || record.service}
                pagination={false}
                bordered
              />
              {!freelancer?.services_offered?.length && <Alert message="No services added yet" type="warning" showIcon className="mt-4" />}
            </TabPane>

            {/* 5. Location */}
            <TabPane tab={<span><EnvironmentOutlined /> Location</span>} key="location">
              <Row gutter={[24, 16]}>
                <Col span={12}><Form.Item name="country" label="Country"><Select><Option value="India">India</Option><Option value="UAE">UAE</Option></Select></Form.Item></Col>
                <Col span={12}><Form.Item name="state" label="State"><Input/></Form.Item></Col>
                <Col span={12}><Form.Item name="city" label="City"><Input/></Form.Item></Col>
                <Col span={12}><Form.Item name="po_box" label="PO Box"><Input/></Form.Item></Col>
              </Row>
            </TabPane>

            {/* 6. Payment */}
            <TabPane tab={<span><DollarCircleOutlined /> Payment</span>} key="payment">
              <Row gutter={[24, 16]}>
                <Col span={12}>
                  <Form.Item name="preferredMethod" label="Payment Method">
                    <Select><Option value="Cash">Cash</Option><Option value="Bank Transfer">Bank Transfer</Option></Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="preferredCurrency" label="Currency">
                    <Select>
                      {currencies.map(c => <Option key={c._id} value={c._id}>{c.code} ({c.symbol})</Option>)}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}><Form.Item name="gstNumber" label="VAT/GST Number"><Input/></Form.Item></Col>
              </Row>
            </TabPane>

            {/* 7. Documents */}
            <TabPane tab={<span><FileTextOutlined /> Documents</span>} key="documents">
               <Row gutter={[24, 24]}>
                 {['identityProof', 'addressProof', 'resume', 'certificate'].map(type => {
                   const doc = freelancer?.documents?.find(d => d.type === type);
                   return (
                     <Col span={12} key={type}>
                       <Card title={type.replace(/([A-Z])/g, ' $1').trim()} size="small" 
                         className={doc?.verified ? "border-green-200" : "border-gray-200"}
                       >
                         {doc ? (
                           <div className="mb-2">
                             {doc.verified ? <Tag color="green">Verified</Tag> : <Tag color="orange">Pending</Tag>}
                             <div className="text-xs text-gray-500 mt-1">Uploaded: {new Date(doc.uploaded_at).toLocaleDateString()}</div>
                           </div>
                         ) : <Text type="secondary" className="block mb-2">Not uploaded</Text>}
                         
                         <Upload 
                           beforeUpload={() => false} 
                           maxCount={1}
                           onChange={(info) => handleDocChange(info, type)}
                           fileList={fileList[type]}
                         >
                           <Button icon={<UploadOutlined />}>{doc ? "Re-upload" : "Upload"}</Button>
                         </Upload>
                       </Card>
                     </Col>
                   )
                 })}
               </Row>
            </TabPane>

          </Tabs>
        </Form>
      </div>
    </div>
  );
};

export default UpdateFreelancerProfile;