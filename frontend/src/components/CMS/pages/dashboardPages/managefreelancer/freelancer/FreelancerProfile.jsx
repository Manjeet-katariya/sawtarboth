import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { apiService } from "../../../../../../manageApi/utils/custom.apiservice"; 
import { showToast } from "../../../../../../manageApi/utils/toast"; 
import {
  FaArrowLeft,
  FaPhone,
  FaEnvelope,
  FaBox,
  FaServicestack,
  FaAward,
  FaMapMarkerAlt,
  FaUserCheck,
  FaRegCheckCircle,
  FaRegTimesCircle,
  FaClock,
  FaInfoCircle,
  FaGlobe,
} from "react-icons/fa";
import { PiShieldCheck } from "react-icons/pi";
import {
  CheckOutlined,
  CloseOutlined,
  EyeOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import {
  Card,
  Modal,
  Button,
  Input,
  Spin,
  Avatar,
  Tag,
  Tooltip,
  Typography,
  Image,
  Space,
  Row,
  Col,
  Empty,
  Badge,
  Statistic,
  Descriptions,
} from "antd";

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

// Define base URL for images
const BASE_URL = "http://localhost:5000";

const FreelancerProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  // Get freelancerId from Query Params
  const params = new URLSearchParams(location.search);
  const freelancerId = params.get("freelancerId");

  const [freelancer, setFreelancer] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [verificationModalOpen, setVerificationModalOpen] = useState(false);
  const [verifyingDoc, setVerifyingDoc] = useState(null);
  const [selectedDocId, setSelectedDocId] = useState(null);
  const [isApproving, setIsApproving] = useState(false);
  const [reason, setReason] = useState("");
  const [suggestion, setSuggestion] = useState("");

  // Theme Config (From Snippet 1)
  const theme = {
    primary: "#7e22ce",
    primaryLight: "#a855f7",
    secondary: "#f3e8ff",
    text: "#1f2937",
    textLight: "#6b7280",
    background: "#faf5ff",
    cardBg: "#ffffff",
  };

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    fetchFreelancer();
  }, [freelancerId, token]);

  const fetchFreelancer = async () => {
    if (!freelancerId) return;
    setLoading(true);
    try {
      // API call using query param
      const response = await apiService.get(`/freelancer/b2c?freelancerId=${freelancerId}`);
      
      // Handle both array response (from previous context) or single object
      if (response.success) {
        if (Array.isArray(response.freelancers) && response.freelancers.length > 0) {
          setFreelancer(response.freelancers[0]);
        } else if (response.freelancer) {
          setFreelancer(response.freelancer);
        } else {
            showToast("Freelancer data not found", "error");
        }
      }
    } catch (error) {
      console.error("Error fetching freelancer:", error);
      showToast("Failed to load freelancer details", "error");
    } finally {
      setLoading(false);
    }
  };

  // --- Document Logic ---
  const openVerificationModal = (docId, approving) => {
    setSelectedDocId(docId);
    setIsApproving(approving);
    setReason("");
    setSuggestion("");
    setVerificationModalOpen(true);
  };

  const handleSubmitVerification = async () => {
    if (!isApproving && !reason.trim()) {
      showToast("Reason is required for rejection", "error");
      return;
    }

    setVerifyingDoc(selectedDocId);
    try {
      const response = await apiService.put("/freelancer/b2c/document/verification/check", {
        freelancerId: freelancerId,
        documentId: selectedDocId,
        verified: isApproving,
        reason: reason.trim(),
        suggestion: suggestion.trim(),
      });

      showToast(
        `Document ${isApproving ? "approved" : "rejected"} successfully`,
        "success"
      );
      
      setVerificationModalOpen(false);
      fetchFreelancer(); // Refresh data
    } catch (error) {
      console.error(error);
      showToast(
        error.response?.data?.message || "Failed to update document",
        "error"
      );
    } finally {
      setVerifyingDoc(null);
    }
  };

  const downloadDocument = (path) => {
    if(!path) return;
    const url = path.startsWith("http") ? path : `${BASE_URL}/${path}`;
    window.open(url, "_blank");
  };

  const openImageModal = (document) => {
    setSelectedDocument(document);
    setImageViewerOpen(true);
  };

  const closeImageModal = () => {
    setImageViewerOpen(false);
    setSelectedDocument(null);
  };

  const isImageFile = (filename) => {
    if (!filename) return false;
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg'];
    return imageExtensions.some((ext) => filename.toLowerCase().endsWith(ext));
  };

  // --- UI Config ---
  const statusConfig = {
    registered: { color: "#3b82f6", label: "Registered", icon: <FaInfoCircle /> },
    profile_incomplete: { color: "#f59e0b", label: "Incomplete", icon: <FaInfoCircle /> },
    profile_submitted: { color: "#8b5cf6", label: "Submitted", icon: <FaClock /> },
    under_review: { color: "#f59e0b", label: "Under Review", icon: <FaClock /> },
    approved: { color: "#10b981", label: "Approved", icon: <FaRegCheckCircle /> },
    rejected: { color: "#ef4444", label: "Rejected", icon: <FaRegTimesCircle /> },
    suspended: { color: "#6b7280", label: "Suspended", icon: <PiShieldCheck /> },
  };

  const documentTypeLabel = {
    resume: "Resume",
    portfolio: "Portfolio",
    identityProof: "Identity Proof",
    addressProof: "Address Proof",
    certificate: "Certificate",
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Spin size="large" style={{ color: theme.primary }} />
        <Text className="mt-4 text-gray-500">Loading Profile...</Text>
      </div>
    );
  }

  if (!freelancer) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="text-center shadow-md">
          <FaUserCheck className="text-4xl text-gray-400 mx-auto mb-4" />
          <Title level={4}>Freelancer Not Found</Title>
          <Button onClick={() => navigate(-1)}>Go Back</Button>
        </Card>
      </div>
    );
  }

  const fullName = `${freelancer.name?.first_name || ""} ${freelancer.name?.last_name || ""}`.trim();
  const currentStatus = statusConfig[freelancer.onboarding_status] || statusConfig['registered'];

  return (
    <div className="min-h-screen p-6" style={{ background: theme.background }}>
      
      {/* --- HEADER --- */}
      <div className="mb-6">
        <Button
          icon={<FaArrowLeft />}
          onClick={() => navigate(-1)}
          className="mb-4 text-purple-700 border-purple-200 hover:text-purple-900"
        >
          Back
        </Button>

        <Card 
          className="shadow-xl border-0 overflow-hidden"
          bodyStyle={{ padding: 0 }}
        >
          <div 
            className="p-8" 
            style={{ background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryLight} 100%)` }}
          >
            <Row gutter={[24, 24]} align="middle">
              <Col xs={24} md={4} className="text-center md:text-left">
                <Avatar
                  size={120}
                  src={freelancer.profile_image ? `${BASE_URL}/${freelancer.profile_image}` : undefined}
                  className="border-4 border-white/30 shadow-lg"
                  icon={<FaUserCheck />}
                  style={{ backgroundColor: '#fde3cf', color: '#f56a00', fontSize: '40px' }}
                >
                  {fullName.charAt(0)}
                </Avatar>
              </Col>
              
              <Col xs={24} md={12} className="text-white text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                  <Title level={2} style={{ color: 'white', margin: 0 }}>{fullName}</Title>
                  <Tag color={currentStatus.color} className="border-0 font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    {currentStatus.icon} {currentStatus.label}
                  </Tag>
                </div>
                
                <Space direction="vertical" size={1} className="text-purple-100">
                  <span className="flex items-center gap-2"><FaEnvelope /> {freelancer.email}</span>
                  <span className="flex items-center gap-2">
                    <FaPhone /> {freelancer.mobile?.country_code} {freelancer.mobile?.number}
                    {freelancer.is_mobile_verified && <Badge status="success" text={<span className="text-green-300 text-xs ml-1">Verified</span>} />}
                  </span>
                  <span className="flex items-center gap-2">
                    <FaMapMarkerAlt /> {freelancer.location?.city}, {freelancer.location?.country}
                  </span>
                </Space>
              </Col>

              <Col xs={24} md={8}>
                <Row gutter={[16, 16]}>
                  <Col span={12}>
                    <Statistic 
                      title={<span className="text-purple-200">Experience</span>} 
                      value={freelancer.professional?.experience_years || 0} 
                      suffix="Years" 
                      valueStyle={{ color: 'white' }} 
                      prefix={<FaAward />} 
                    />
                  </Col>
                  <Col span={12}>
                    <Statistic 
                      title={<span className="text-purple-200">Services</span>} 
                      value={freelancer.services_offered?.length || 0} 
                      valueStyle={{ color: 'white' }} 
                      prefix={<FaServicestack />} 
                    />
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
        </Card>
      </div>

      <Row gutter={[24, 24]}>
        
        {/* --- LEFT COLUMN (Info) --- */}
        <Col xs={24} lg={8}>
          <Space direction="vertical" className="w-full" size="large">
            
            {/* Basic Info */}
            <Card title="Basic Info" className="shadow-sm">
              <Descriptions column={1} size="small">
                <Descriptions.Item label="Languages">
                  <Space wrap>
                    {freelancer.languages?.map(l => (
                      <Tag key={l} color="purple">{l.toUpperCase()}</Tag>
                    ))}
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item label="Pincode">{freelancer.location?.pincode || "N/A"}</Descriptions.Item>
                <Descriptions.Item label="Joined">
                  {freelancer.meta?.created_at ? new Date(freelancer.meta.created_at).toLocaleDateString() : "N/A"}
                </Descriptions.Item>
                <Descriptions.Item label="Agreed to Terms">
                   {freelancer.meta?.agreed_to_terms ? <Tag color="green">Yes</Tag> : <Tag color="red">No</Tag>}
                </Descriptions.Item>
              </Descriptions>
            </Card>

            {/* Professional */}
            <Card title="Professional" className="shadow-sm">
              <Descriptions column={1} size="small">
                <Descriptions.Item label="Availability">
                  <Tag color="blue">{freelancer.professional?.availability || "Not specified"}</Tag>
                </Descriptions.Item>
                <Descriptions.Item label="Skills">
                  <Space wrap>
                     {freelancer.professional?.skills?.map(skill => (
                         <Tag key={skill}>{skill}</Tag>
                     ))}
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item label="Bio">
                  <Paragraph ellipsis={{ rows: 3, expandable: true }}>
                    {freelancer.professional?.bio || "No bio provided"}
                  </Paragraph>
                </Descriptions.Item>
              </Descriptions>
            </Card>

            {/* Location */}
            <Card title="Location" className="shadow-sm">
              <Descriptions column={1} size="small">
                <Descriptions.Item label="City">{freelancer.location?.city || "—"}</Descriptions.Item>
                <Descriptions.Item label="State">{freelancer.location?.state || "—"}</Descriptions.Item>
                <Descriptions.Item label="Country">{freelancer.location?.country || "—"}</Descriptions.Item>
                <Descriptions.Item label="PO Box">{freelancer.location?.po_box || "—"}</Descriptions.Item>
              </Descriptions>
            </Card>

            {/* Payment */}
            <Card title="Payment Details" className="shadow-sm">
              <Descriptions column={1} size="small">
                <Descriptions.Item label="Method">{freelancer.payment?.preferred_method || "N/A"}</Descriptions.Item>
                <Descriptions.Item label="Currency">
                  {freelancer.payment?.preferred_currency?.code ? 
                    `${freelancer.payment.preferred_currency.code} (${freelancer.payment.preferred_currency.symbol})` : 
                    "N/A"}
                </Descriptions.Item>
                <Descriptions.Item label="Vat Number">{freelancer.payment?.vat_number || "N/A"}</Descriptions.Item>
              </Descriptions>
            </Card>
          </Space>
        </Col>

        {/* --- RIGHT COLUMN (Services & Docs) --- */}
        <Col xs={24} lg={16}>
          <Space direction="vertical" className="w-full" size="large">
            
            {/* Services */}
            <Card title={<span><FaServicestack className="mr-2 text-purple-600"/> Services Offered</span>} className="shadow-sm">
              {freelancer.services_offered?.length > 0 ? (
                freelancer.services_offered.map((service) => (
                  <Card
                    key={service._id}
                    type="inner"
                    className="mb-4 bg-gray-50 border-gray-200"
                  >
                    <div className="flex justify-between items-start">
                        <div>
                            <Title level={5} className="m-0 text-purple-800">
                            {service.service?.name || service.category?.label || "Unnamed Service"}
                            </Title>
                            <Paragraph className="text-gray-600 mb-3 text-sm">
                            {service.description || "No description provided"}
                            </Paragraph>
                        </div>
                        {!service.is_active && <Tag color="red">Inactive</Tag>}
                    </div>

                    {/* Sub-Services / Pricing */}
                    <div className="bg-white p-3 rounded border flex justify-between items-center">
                        <Text strong>Pricing</Text>
                        <Tag color="green" className="text-sm px-3 py-1">
                            {freelancer.payment?.preferred_currency?.symbol || "$"}{" "}
                            {service.price_range || "Not set"}{" "}
                            {service.unit ? `/ ${service.unit}` : ""}
                        </Tag>
                    </div>

                    {/* Service Images */}
                    {service.images?.length > 0 && (
                      <div className="flex gap-2 mt-4">
                        {service.images.slice(0, 3).map((img, i) => (
                          <Image
                            key={i}
                            width={70}
                            height={70}
                            src={`${BASE_URL}/${img}`}
                            className="rounded border"
                            alt="Service"
                          />
                        ))}
                      </div>
                    )}
                  </Card>
                ))
              ) : (
                <Empty description="No Services Listed" />
              )}
            </Card>

            {/* Documents Verification */}
            <Card title={<span><PiShieldCheck className="mr-2 text-purple-600"/> Documents & Verification</span>} className="shadow-sm">
              <Row gutter={[16, 16]}>
                {freelancer.documents?.map((doc) => (
                  <Col xs={24} sm={12} key={doc._id}>
                    <Card size="small" className="h-full border-gray-200 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <Text strong className="capitalize">{documentTypeLabel[doc.type] || doc.type}</Text>
                        <Badge 
                          status={doc.verified ? "success" : doc.reason ? "error" : "processing"} 
                          text={doc.verified ? "Verified" : doc.reason ? "Rejected" : "Pending"} 
                        />
                      </div>
                      
                      <Space className="w-full justify-between mt-4">
                        <Space>
                           {isImageFile(doc.path) && (
                              <Tooltip title="View">
                                <Button size="small" icon={<EyeOutlined />} onClick={() => openImageModal(doc)} />
                              </Tooltip>
                           )}
                          <Tooltip title="Download">
                            <Button size="small" icon={<DownloadOutlined />} onClick={() => downloadDocument(doc.path)} />
                          </Tooltip>
                        </Space>

                        {/* Admin Actions */}
                        {!doc.verified && (
                          <Space>
                            <Tooltip title="Approve">
                              <Button 
                                size="small" 
                                type="primary" 
                                className="bg-green-500 border-green-500 hover:bg-green-600" 
                                icon={<CheckOutlined />} 
                                onClick={() => openVerificationModal(doc._id, true)} 
                              />
                            </Tooltip>
                            <Tooltip title="Reject">
                              <Button 
                                size="small" 
                                type="primary" 
                                danger 
                                icon={<CloseOutlined />} 
                                onClick={() => openVerificationModal(doc._id, false)} 
                              />
                            </Tooltip>
                          </Space>
                        )}
                      </Space>
                      
                      {/* Show rejection reason if rejected */}
                      {doc.reason && (
                        <div className="mt-3 p-2 bg-red-50 rounded text-xs text-red-500 border border-red-100">
                          <strong>Reason:</strong> {doc.reason}
                        </div>
                      )}
                      
                      <div className="text-xs text-gray-400 mt-2 text-right">
                        Uploaded: {doc.uploaded_at ? new Date(doc.uploaded_at).toLocaleDateString() : "N/A"}
                      </div>
                    </Card>
                  </Col>
                ))}
                {(!freelancer.documents || freelancer.documents.length === 0) && <Empty className="w-full" description="No documents uploaded" />}
              </Row>
            </Card>

            {/* Portfolio / Gallery */}
            <Card title={<span><FaGlobe className="mr-2 text-purple-600"/> Portfolio & Gallery</span>} className="shadow-sm">
              {freelancer.gallery?.length > 0 ? (
                <Row gutter={[16, 16]}>
                    {freelancer.gallery.map((img, idx) => (
                        <Col key={idx} xs={12} sm={8} md={6}>
                            <Image 
                                src={`${BASE_URL}/${img}`} 
                                className="rounded border object-cover h-32 w-full"
                                alt={`Gallery ${idx}`}
                            />
                        </Col>
                    ))}
                </Row>
              ) : (
                  <Empty description="No gallery images uploaded" />
              )}
            </Card>
            
            {/* Portfolio Projects (if any) */}
            {freelancer.portfolio?.length > 0 && (
              <Card title={<span><FaBox className="mr-2 text-purple-600"/> Portfolio Projects</span>} className="shadow-sm">
                <Row gutter={[16, 16]}>
                  {freelancer.portfolio.map((item, idx) => (
                    <Col xs={24} md={12} key={idx}>
                      <Card hoverable className="h-full" 
                        cover={item.images?.[0] && (
                          <img alt="portfolio" src={`${BASE_URL}/${item.images[0]}`} className="h-40 object-cover" />
                        )}
                      >
                        <Card.Meta 
                          title={item.title || "Untitled Project"}
                          description={
                            <div>
                              <Text type="secondary" className="text-xs">
                                {item.category?.name || "Uncategorized"}
                              </Text>
                              <Paragraph ellipsis={{ rows: 2 }} className="mt-1 mb-0">
                                {item.description || "No description"}
                              </Paragraph>
                            </div>
                          }
                        />
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Card>
            )}

          </Space>
        </Col>
      </Row>

      {/* --- MODALS --- */}
      
      {/* Image Preview */}
      <Modal open={imageViewerOpen} onCancel={closeImageModal} footer={null} width={800} centered>
        {selectedDocument && (
          <img 
            src={`${BASE_URL}/${selectedDocument.path}`} 
            alt="Document" 
            style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain' }} 
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://via.placeholder.com/800x600?text=Image+Load+Error";
            }}
          />
        )}
      </Modal>

      {/* Verification Modal */}
      <Modal
        open={verificationModalOpen}
        onCancel={() => setVerificationModalOpen(false)}
        title={isApproving ? <span className="text-green-600">Approve Document</span> : <span className="text-red-600">Reject Document</span>}
        footer={[
          <Button key="back" onClick={() => setVerificationModalOpen(false)}>Cancel</Button>,
          <Button 
            key="submit" 
            type="primary" 
            danger={!isApproving}
            className={isApproving ? "bg-green-600 border-green-600 hover:bg-green-700" : ""}
            loading={verifyingDoc === selectedDocId}
            onClick={handleSubmitVerification}
          >
            {isApproving ? "Confirm Approval" : "Confirm Rejection"}
          </Button>
        ]}
      >
        {!isApproving && (
          <div className="mb-4">
            <Text type="danger" className="mb-1 block">Rejection Reason *</Text>
            <TextArea 
              rows={3} 
              value={reason} 
              onChange={(e) => setReason(e.target.value)} 
              placeholder="e.g. Document is blurry, incomplete information, etc." 
            />
          </div>
        )}
        <div>
          <Text strong>Suggestion (Optional)</Text>
          <TextArea 
            rows={2} 
            value={suggestion} 
            onChange={(e) => setSuggestion(e.target.value)} 
            placeholder="e.g. Please upload a clearer copy..." 
          />
        </div>
      </Modal>

    </div>
  );
};

export default FreelancerProfile;