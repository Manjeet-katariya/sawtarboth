import React, { useState, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  Button,
  Modal,
  Form,
  Input,
  Switch,
  Space,
  Typography,
  Popconfirm,
  Tooltip,
  Tag,
  Card,
  Row,
  Col,
  Statistic,
  Badge,
  Divider
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  UndoOutlined,
  ThunderboltOutlined,
  AppstoreOutlined,
  CheckCircleOutlined,
  StarOutlined,
  StarFilled,
  FileTextOutlined
} from '@ant-design/icons';
import { apiService } from "../../../../../../manageApi/utils/custom.apiservice";
import CustomTable from "../../../custom/CustomTable";
import { showToast } from '../../../../../../manageApi/utils/toast';
import { showConfirmDialog, showSuccessAlert, showErrorAlert } from '../../../../../../manageApi/utils/sweetAlert';
import { useForm, Controller } from 'react-hook-form';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

// --- THEME CONFIGURATION ---
const THEME = {
  primary: "#722ed1", // Purple
  accent: "#13c2c2",  // Cyan
  success: "#52c41a",
  warning: "#faad14",
  error: "#ff4d4f",
};

const Services = () => {
  const { token } = useSelector((state) => state.auth);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalResults: 0,
    itemsPerPage: 10,
  });
  const [filters, setFilters] = useState({});

  const { control, handleSubmit, reset, setError, clearErrors, formState: { errors: formErrors } } = useForm({
    defaultValues: {
      name: '',
      description: '',
      is_featured: false,
      is_active: true,
    },
  });

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    fetchServices();
  }, [token]);

  // --- STATS CALCULATION ---
  const stats = useMemo(() => {
    return {
      total: pagination.totalResults,
      active: services.filter(s => s.is_active === true).length,
      featured: services.filter(s => s.is_featured === true).length
    };
  }, [services, pagination.totalResults]);

  const fetchServices = async (page = 1, limit = 10, currentFilters = {}) => {
    setLoading(true);
    try {
      // Mapping filters to API expectations
      const params = { 
        page, 
        limit,
        ...currentFilters 
      };

      const response = await apiService.get('/freelancer/services', params);

      // Adapt to your API response: response.data contains the list
      setServices(response.data || []);
      setPagination({
        currentPage: response.pagination?.page || 1,
        totalPages: response.pagination?.totalPages || 1,
        totalResults: response.pagination?.total || 0,
        itemsPerPage: response.pagination?.limit || 10,
      });
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to fetch services', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (newFilters) => {
    // Format filters for the API
    const formattedFilters = {};
    if (newFilters.is_active !== undefined && newFilters.is_active !== '') {
        formattedFilters.is_active = newFilters.is_active;
    }
    if (newFilters.is_featured !== undefined && newFilters.is_featured !== '') {
        formattedFilters.is_featured = newFilters.is_featured;
    }

    setFilters(formattedFilters);
    fetchServices(1, pagination.itemsPerPage, formattedFilters);
  };

  const handlePageChange = (page, limit) => {
    fetchServices(page, limit, filters);
  };

  const openEditModal = (service) => {
    setEditingService(service);
    reset({
      name: service.name,
      description: service.description,
      is_featured: service.is_featured,
      is_active: service.is_active,
    });
    clearErrors();
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingService(null);
    reset();
    clearErrors();
  };

  const handleSaveService = async (data) => {
    setSubmitting(true);
    try {
      const payload = {
        name: data.name,
        description: data.description,
        is_featured: data.is_featured,
        is_active: data.is_active,
      };

      if (editingService) {
        await apiService.put(`/freelancer/services/${editingService._id}`, payload);
        showSuccessAlert('Updated', 'Service updated successfully');
      } else {
        await apiService.post('/freelancer/services', payload);
        showSuccessAlert('Created', 'Service created successfully');
      }

      handleCancel();
      fetchServices(pagination.currentPage, pagination.itemsPerPage, filters);
    } catch (error) {
      // Handling your specific error format: { errors: [{ field: 'name', message: '...' }] }
      if (error.response?.data?.errors) {
        error.response.data.errors.forEach((err) => {
          setError(err.field, { type: 'manual', message: err.message });
        });
        showErrorAlert('Validation Error', 'Please check the highlighted fields');
      } else {
        showErrorAlert('Error', error.response?.data?.message || 'Failed to save service');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const action = currentStatus ? 'delete' : 'restore';
    const result = await showConfirmDialog(
      `${currentStatus ? 'Deactivate' : 'Restore'} Service`,
      `Are you sure you want to ${currentStatus ? 'deactivate' : 'restore'} this service?`,
      currentStatus ? 'Deactivate' : 'Restore'
    );

    if (result.isConfirmed) {
      try {
        if (currentStatus) {
            await apiService.delete(`/freelancer/services/${id}`);
        } else {
            await apiService.put(`/freelancer/services/${id}/restore`);
        }
        showSuccessAlert('Success', `Service ${currentStatus ? 'deactivated' : 'restored'} successfully`);
        fetchServices(pagination.currentPage, pagination.itemsPerPage, filters);
      } catch (error) {
        showErrorAlert('Error', error.response?.data?.message || 'Action failed');
      }
    }
  };

  const handlePermanentDelete = async (id) => {
    const result = await showConfirmDialog(
      'Permanent Delete',
      'This will remove the service forever. This action cannot be undone.',
      'Delete Forever',
      'error'
    );

    if (result.isConfirmed) {
      try {
        await apiService.delete(`/freelancer/services/${id}/permanent`);
        showSuccessAlert('Deleted', 'Service removed permanently');
        fetchServices(pagination.currentPage, pagination.itemsPerPage, filters);
      } catch (error) {
        showErrorAlert('Error', error.response?.data?.message || 'Permanent delete failed');
      }
    }
  };

  const columns = [
    {
      key: 'name',
      title: 'Service Name',
      sortable: true,
      render: (name, record) => (
        <Space direction="vertical" size={0}>
          <Text strong style={{ color: THEME.primary }}>{name}</Text>
          <Text type="secondary" style={{ fontSize: '11px' }}>{record.slug}</Text>
        </Space>
      ),
    },
    {
      key: 'description',
      title: 'Description',
      render: (text) => (
        <Tooltip title={text}>
          <Paragraph ellipsis={{ rows: 1 }} style={{ maxWidth: 200, margin: 0 }}>
            {text || 'No description'}
          </Paragraph>
        </Tooltip>
      ),
    },
    {
      key: 'is_featured',
      title: 'Featured',
      filterable: true,
      filterKey: 'is_featured',
      filterOptions: [
        { value: 'true', label: 'Featured' },
        { value: 'false', label: 'Standard' },
      ],
      render: (val) => val ? 
        <Tag color="gold" icon={<StarFilled />}>Featured</Tag> : 
        <Tag color="default">Standard</Tag>,
    },
    {
      key: 'is_active',
      title: 'Status',
      filterable: true,
      filterKey: 'is_active',
      filterOptions: [
        { value: 'true', label: 'Active' },
        { value: 'false', label: 'Inactive' },
      ],
      render: (val) => (
        <Badge 
          status={val ? 'success' : 'error'} 
          text={val ? 'Active' : 'Inactive'} 
        />
      ),
    },
    {
      key: 'actions',
      title: 'Actions',
      align: 'right',
      render: (_, record) => (
        <Space>
          <Tooltip title="Edit">
            <Button
              size="small"
              shape="circle"
              icon={<EditOutlined style={{ color: THEME.primary }} />}
              onClick={() => openEditModal(record)}
            />
          </Tooltip>
          
          {record.is_active ? (
            <Tooltip title="Deactivate">
              <Button 
                size="small" 
                shape="circle" 
                danger 
                icon={<DeleteOutlined />} 
                onClick={() => handleToggleStatus(record._id, true)}
              />
            </Tooltip>
          ) : (
            <Space>
              <Tooltip title="Restore">
                <Button 
                  size="small" 
                  shape="circle" 
                  style={{ color: THEME.success, borderColor: THEME.success }}
                  icon={<UndoOutlined />} 
                  onClick={() => handleToggleStatus(record._id, false)}
                />
              </Tooltip>
              <Tooltip title="Permanent Delete">
                <Button 
                  size="small" 
                  shape="circle" 
                  type="primary"
                  danger
                  icon={<DeleteOutlined />} 
                  onClick={() => handlePermanentDelete(record._id)}
                />
              </Tooltip>
            </Space>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="mb-6">
        <Row justify="space-between" align="middle" gutter={[16, 16]}>
          <Col>
            <Title level={3} style={{ margin: 0 }}>Freelancer Services</Title>
            <Text type="secondary">Create and manage categories of services offered by freelancers.</Text>
          </Col>
          <Col>
            <Space>
              <Button icon={<ReloadOutlined />} onClick={() => fetchServices(pagination.currentPage, pagination.itemsPerPage, filters)}>
                Refresh
              </Button>
              <Button 
                type="primary" 
                icon={<PlusOutlined />} 
                size="large"
                style={{ backgroundColor: THEME.primary, borderColor: THEME.primary }}
                onClick={() => {
                  setEditingService(null);
                  reset({ name: '', description: '', is_featured: false, is_active: true });
                  setIsModalOpen(true);
                }}
              >
                Add Service
              </Button>
            </Space>
          </Col>
        </Row>
      </div>

      {/* Stats Cards */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={8}>
          <Card bordered={false} className="shadow-sm border-t-4" style={{ borderColor: THEME.primary }}>
            <Statistic 
                title="Total Services" 
                value={stats.total} 
                prefix={<AppstoreOutlined style={{ color: THEME.primary }} />} 
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card bordered={false} className="shadow-sm border-t-4" style={{ borderColor: THEME.success }}>
            <Statistic 
                title="Active Now" 
                value={stats.active} 
                prefix={<CheckCircleOutlined style={{ color: THEME.success }} />} 
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card bordered={false} className="shadow-sm border-t-4" style={{ borderColor: THEME.warning }}>
            <Statistic 
                title="Featured" 
                value={stats.featured} 
                prefix={<StarFilled style={{ color: THEME.warning }} />} 
            />
          </Card>
        </Col>
      </Row>

      {/* Data Table */}
      <Card bordered={false} className="shadow-md rounded-lg" bodyStyle={{ padding: 0 }}>
        <div className="p-4 border-b border-gray-100 flex items-center gap-2">
            <ThunderboltOutlined style={{ fontSize: '20px', color: THEME.primary }} />
            <span className="font-semibold text-lg text-gray-700">Service Directory</span>
        </div>
        <CustomTable
          columns={columns}
          data={services}
          totalItems={pagination.totalResults}
          currentPage={pagination.currentPage}
          itemsPerPage={pagination.itemsPerPage}
          onPageChange={handlePageChange}
          onFilter={handleFilter}
          loading={loading}
        />
      </Card>

      {/* Modal Form */}
      <Modal
        title={
          <div className="flex items-center gap-2 text-purple-800">
            {editingService ? <EditOutlined /> : <PlusOutlined />}
            {editingService ? 'Edit Service Details' : 'Register New Service'}
          </div>
        }
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={600}
        maskClosable={false}
      >
        <Divider className="my-2" />
        <Form layout="vertical" onFinish={handleSubmit(handleSaveService)} className="mt-4">
          <Controller
            name="name"
            control={control}
            rules={{ required: 'Service name is required', maxLength: 50 }}
            render={({ field }) => (
              <Form.Item 
                label="Service Name" 
                required 
                validateStatus={formErrors.name ? 'error' : ''}
                help={formErrors.name?.message}
              >
                <Input {...field} placeholder="e.g. Graphic Design" size="large" prefix={<AppstoreOutlined className="text-gray-400" />} />
              </Form.Item>
            )}
          />

          <Controller
            name="description"
            control={control}
            rules={{ maxLength: 500 }}
            render={({ field }) => (
              <Form.Item 
                label="Description" 
                validateStatus={formErrors.description ? 'error' : ''}
                help={formErrors.description?.message}
              >
                <TextArea {...field} rows={4} placeholder="Describe the scope of this service..." />
              </Form.Item>
            )}
          />

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <Row gutter={16}>
                <Col span={12}>
                    <Controller
                        name="is_featured"
                        control={control}
                        render={({ field: { value, onChange } }) => (
                        <Form.Item label="Featured Service" className="mb-0">
                            <Space>
                                <Switch checked={value} onChange={onChange} checkedChildren={<StarFilled />} unCheckedChildren={<StarOutlined />} />
                                <Text type="secondary" style={{ fontSize: '12px' }}>Highlight on home</Text>
                            </Space>
                        </Form.Item>
                        )}
                    />
                </Col>
                <Col span={12}>
                    <Controller
                        name="is_active"
                        control={control}
                        render={({ field: { value, onChange } }) => (
                        <Form.Item label="Initial Status" className="mb-0">
                            <Space>
                                <Switch checked={value} onChange={onChange} />
                                <Text type="secondary" style={{ fontSize: '12px' }}>Visible to users</Text>
                            </Space>
                        </Form.Item>
                        )}
                    />
                </Col>
            </Row>
          </div>

          <Form.Item className="text-right mt-6 mb-0">
            <Space>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={submitting}
                style={{ backgroundColor: THEME.primary, borderColor: THEME.primary }}
              >
                {editingService ? 'Update Service' : 'Create Service'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Services;