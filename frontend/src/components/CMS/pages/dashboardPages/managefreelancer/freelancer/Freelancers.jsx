import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  Space,
  Tag,
  Tooltip,
  Modal,
  Input,
  Tabs,
  Popconfirm,
  Alert,
  message,
  Badge,
  Typography,
  Avatar,
  Row,
  Col,
  Statistic,
  Table
} from "antd";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  EyeOutlined,
  CheckOutlined,
  CloseOutlined,
  PhoneOutlined,
  MailOutlined,
  GlobalOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  UserSwitchOutlined,
  FileTextOutlined,
  StopOutlined,
  UserAddOutlined,
  CreditCardOutlined,
} from "@ant-design/icons";
import moment from "moment";
import { apiService } from "../../../../../../manageApi/utils/custom.apiservice";
import CustomTable from "../../../custom/CustomTable";

const { TextArea } = Input;
const { Title, Text } = Typography;

// --- THEME CONFIGURATION ---
const THEME = {
  primary: "#722ed1",
  secondary: "#1890ff",
  success: "#52c41a",
  warning: "#faad14",
  error: "#ff4d4f",
  bgLight: "#f9f0ff",
};

const roleSlugMap = {
  0: "superadmin",
  1: "admin",
  5: "vendor-b2c",
  6: "vendor-b2b",
  7: "freelancer",
  11: "accountant",
};

const useFreelancerPermission = () => {
  const { permissions } = useSelector((s) => s.auth);
  const p = permissions?.["Partners→All Partners"] ?? {};
  return {
    canView: !!p.canView,
    canAdd: !!p.canAdd,
    canEdit: !!p.canEdit,
    canDelete: !!p.canDelete,
    canApprove: !!p.canEdit,
    canReject: !!p.canDelete,
  };
};

const Freelancers = () => {
  const navigate = useNavigate();
  const { token, user } = useSelector((s) => s.auth);
  const perm = useFreelancerPermission();
  const roleSlug = roleSlugMap[user?.role?.code] ?? "dashboard";

  const [activeTab, setActiveTab] = useState("approved"); 
  const [loading, setLoading] = useState(true);
  const [freelancers, setFreelancers] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 });

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalResults: 0,
    itemsPerPage: 10,
  });

  const [selectedFreelancer, setSelectedFreelancer] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const [showRateCardModal, setShowRateCardModal] = useState(false);
  const [rateCardData, setRateCardData] = useState([]);
  const [rateCardFreelancerName, setRateCardFreelancerName] = useState("");

  const statusMap = { pending: 0, approved: 1, rejected: 2 };

  const statusConfig = {
    0: { label: "Pending", color: "warning", icon: <ClockCircleOutlined /> },
    1: { label: "Approved", color: "success", icon: <CheckCircleOutlined /> },
    2: { label: "Rejected", color: "error", icon: <CloseCircleOutlined /> },
  };

  const onboardingStatusConfig = {
    registered: { label: "Registered", color: "default", icon: <UserAddOutlined /> },
    profile_incomplete: { label: "Profile Incomplete", color: "warning", icon: <FileTextOutlined /> },
    profile_submitted: { label: "Profile Submitted", color: "processing", icon: <ClockCircleOutlined /> },
    under_review: { label: "Under Review", color: "processing", icon: <EyeOutlined /> },
    approved: { label: "Approved", color: "success", icon: <CheckCircleOutlined /> },
    rejected: { label: "Rejected", color: "error", icon: <CloseCircleOutlined /> },
    suspended: { label: "Suspended", color: "volcano", icon: <StopOutlined /> },
  };

  const fetchFreelancers = useCallback(async (page = 1, limit = 10) => {
    if (!token || !perm.canView) return;
    setLoading(true);
    try {
      const params = {
        page,
        limit,
        status: statusMap[activeTab],
      };
      // Corrected API endpoint as requested
      const res = await apiService.get("/freelancer/b2c", params);

      if (res.success) {
        setFreelancers(res.freelancers || []);
        setPagination({
          currentPage: res.pagination?.page || 1,
          totalPages: res.pagination?.totalPages || 1,
          totalResults: res.pagination?.total || 0,
          itemsPerPage: res.pagination?.limit || 10,
        });
        if (res.stats) setStats(res.stats);
      }
    } catch (err) {
      message.error("Failed to load freelancers");
    } finally {
      setLoading(false);
    }
  }, [activeTab, token, perm.canView]);

  useEffect(() => {
    fetchFreelancers(pagination.currentPage, pagination.itemsPerPage);
  }, [fetchFreelancers]);

  const handleTabChange = (key) => {
    setActiveTab(key);
    setPagination((p) => ({ ...p, currentPage: 1 }));
  };

  const handleApprove = async (id) => {
    setActionLoading(id);
    try {
      const response = await apiService.put(`/freelancer/b2c/${id}/status`, { status: 1 });
      if (response.success) {
        message.success("Freelancer approved successfully!");
        fetchFreelancers();
      }
    } catch (err) {
      message.error("Failed to approve freelancer");
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) return message.error("Reason is required");
    setActionLoading(selectedFreelancer._id);
    try {
      const response = await apiService.put(`/freelancer/b2c/${selectedFreelancer._id}/status`, {
        status: 2,
        rejection_reason: rejectionReason,
      });
      if (response.success) {
        message.success("Freelancer rejected");
        setShowRejectModal(false);
        fetchFreelancers();
      }
    } finally {
      setActionLoading(null);
    }
  };

  // --- Mapped to match your Freelancer Model services_offered ---
  const handleViewRateCard = (record) => {
    const data = record.services_offered?.map((item) => ({
      _id: item._id,
      serviceName: item.service?.name || "N/A",
      price_range: item.price_range,
      unit: item.unit,
      currency: record.payment?.preferred_currency?.symbol || "₹"
    })) || [];

    setRateCardData(data);
    setRateCardFreelancerName(`${record.name?.first_name} ${record.name?.last_name}`);
    setShowRateCardModal(true);
  };

  const columns = useMemo(() => [
    {
      title: "Freelancer Profile",
      width: 280,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Avatar size={48} style={{ background: THEME.bgLight, color: THEME.primary }}>
            {record.name?.first_name?.[0]?.toUpperCase()}
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-gray-800 truncate text-base">
              {record.name?.first_name} {record.name?.last_name}
            </div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <MailOutlined /> {record.email}
            </div>
            <div className="text-xs text-gray-400 mt-1">
              Joined: {moment(record.createdAt).format("DD MMM YYYY")}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Onboarding Status",
      width: 180,
      render: (_, record) => {
        const config = onboardingStatusConfig[record.onboarding_status] || onboardingStatusConfig.registered;
        return (
          <Tag color={config.color} style={{ borderRadius: 12, padding: "2px 10px", display: "flex", width: "fit-content", alignItems: "center", gap: "6px" }}>
            {config.icon} {config.label}
          </Tag>
        );
      },
    },
    {
      title: "Contact & Location",
      width: 200,
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <PhoneOutlined className="text-gray-400"/>
            <span>{record.mobile?.country_code} {record.mobile?.number}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
            <GlobalOutlined className="text-gray-400"/>
            <span className="truncate max-w-[150px]">{record.location?.city}, {record.location?.state}</span>
          </div>
        </Space>
      )
    },
    {
      title: "Professional Info",
      width: 150,
      render: (_, record) => (
        <Space direction="vertical" size={2}>
          <Tag color="purple">
            <SafetyCertificateOutlined className="mr-1"/>
            {record.professional?.experience_years || 0} Yrs Exp.
          </Tag>
          <div className="text-xs text-gray-500 pl-1">
            {record.services_offered?.length || 0} Services
          </div>
        </Space>
      ),
    },
    {
      title: "Actions",
      fixed: "right",
      width: 140,
      align: 'center',
      render: (_, record) => (
        <Space>
          <Tooltip title="View Details">
            <Button
              icon={<EyeOutlined style={{ color: THEME.primary }} />}
              size="small" shape="circle" style={{ borderColor: THEME.primary }}
              onClick={() => navigate(`/dashboard/${roleSlug}/freelancer?freelancerId=${record._id}`)}
            />
          </Tooltip>

          {activeTab === 'approved' && (
            <Tooltip title="View Rate Card">
              <Button
                icon={<CreditCardOutlined style={{ color: '#13c2c2' }} />}
                size="small" shape="circle" style={{ borderColor: '#13c2c2' }}
                onClick={() => handleViewRateCard(record)}
              />
            </Tooltip>
          )}

          {activeTab === "pending" && perm.canApprove && (
            <Popconfirm title="Approve Freelancer?" onConfirm={() => handleApprove(record._id)}>
              <Button
                type="primary" size="small" shape="circle" icon={<CheckOutlined />}
                style={{ backgroundColor: THEME.success, borderColor: THEME.success }}
                loading={actionLoading === record._id}
              />
            </Popconfirm>
          )}

          {activeTab === "pending" && perm.canReject && (
            <Button
              danger size="small" shape="circle" icon={<CloseOutlined />}
              onClick={() => { setSelectedFreelancer(record); setShowRejectModal(true); }}
              loading={actionLoading === record._id}
            />
          )}
        </Space>
      ),
    },
  ], [activeTab, perm, actionLoading, navigate, roleSlug]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <Title level={3} style={{ margin: 0 }}>Freelancer Management</Title>
        <Text type="secondary">Review applications and manage freelancer profiles.</Text>
        <Row gutter={[16, 16]} className="mt-6">
          <Col xs={24} sm={8}>
            <Card bordered={false} className="shadow-sm border-t-4" style={{ borderColor: THEME.primary }}>
              <Statistic title="Total Freelancers" value={stats.total} prefix={<TeamOutlined style={{ color: THEME.primary }} />} />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card bordered={false} className="shadow-sm border-t-4" style={{ borderColor: THEME.warning }}>
              <Statistic title="Pending Review" value={stats.pending} prefix={<UserSwitchOutlined style={{ color: THEME.warning }} />} />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card bordered={false} className="shadow-sm border-t-4" style={{ borderColor: THEME.success }}>
              <Statistic title="Active Partners" value={stats.approved} prefix={<CheckCircleOutlined style={{ color: THEME.success }} />} />
            </Card>
          </Col>
        </Row>
      </div>

      <Card bordered={false} className="shadow-md rounded-lg" bodyStyle={{ padding: 0 }}>
        <Tabs 
          activeKey={activeTab} onChange={handleTabChange} type="card" size="large"
          tabBarStyle={{ margin: 0, paddingLeft: 16, paddingTop: 16, background: '#fafafa' }}
          items={[
            { key: 'approved', label: <span><CheckCircleOutlined /> Approved <Badge count={stats.approved} style={{ marginLeft: 8, backgroundColor: THEME.success }} /></span> },
            { key: 'pending', label: <span><ClockCircleOutlined /> Pending <Badge count={stats.pending} style={{ marginLeft: 8, backgroundColor: THEME.warning }} /></span> },
            { key: 'rejected', label: <span><CloseCircleOutlined /> Rejected <Badge count={stats.rejected} style={{ marginLeft: 8, backgroundColor: THEME.error }} /></span> }
          ]}
        />
        <CustomTable
          columns={columns} data={freelancers} loading={loading}
          totalItems={pagination.totalResults} currentPage={pagination.currentPage}
          onPageChange={(p, l) => fetchFreelancers(p, l)}
          scroll={{ x: 1000 }} rowKey="_id"
        />
      </Card>

      <Modal
        open={showRejectModal}
        title={<div className="flex items-center gap-2 text-red-600 font-bold"><CloseCircleOutlined /> Reject Application</div>}
        onCancel={() => setShowRejectModal(false)}
        onOk={handleReject} okText="Confirm Rejection" okButtonProps={{ danger: true, loading: actionLoading === selectedFreelancer?._id }}
        width={500} centered destroyOnClose
      >
        {selectedFreelancer && (
          <div className="pt-2">
            <Alert message="Provide a valid reason for rejection." type="warning" showIcon className="mb-4" />
            <TextArea rows={4} placeholder="E.g., Portfolio is insufficient..." value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} showCount maxLength={500} />
          </div>
        )}
      </Modal>

      <Modal
        open={showRateCardModal}
        title={<div className="flex items-center gap-2"><CreditCardOutlined style={{ color: '#13c2c2' }} /> Rate Card: <b>{rateCardFreelancerName}</b></div>}
        onCancel={() => setShowRateCardModal(false)}
        footer={[<Button key="close" type="primary" onClick={() => setShowRateCardModal(false)}>Close</Button>]}
        width={700} centered
      >
        <Table
          dataSource={rateCardData} rowKey="_id" pagination={false} bordered size="small"
          columns={[
            { title: "Service", dataIndex: "serviceName", render: t => <Text strong>{t}</Text> },
            { title: "Price Range", dataIndex: "price_range", render: (p, r) => <Tag color="green">{r.currency} {p}</Tag> },
            { title: "Unit", dataIndex: "unit", render: u => <Tag color="blue">{u}</Tag> }
          ]}
        />
      </Modal>
    </div>
  );
};

export default Freelancers;