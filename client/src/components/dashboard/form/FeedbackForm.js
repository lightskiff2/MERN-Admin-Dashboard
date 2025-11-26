import React from 'react';
import { Row, Col } from 'antd';
import { Form, Input, Button, Select } from 'antd';
import { FileTextOutlined, CheckCircleOutlined } from '@ant-design/icons';

function FeedbackForm({ feedback, onFinish, loading }) {
  return (
    <>
      <Form
        name="feedback_form"
        className="login-form"
        initialValues={feedback}
        onFinish={onFinish}
        layout="vertical"
        size="large"
        style={{ clear: 'both' }}
      >
        <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
          <Col span={24}>
            <Form.Item
              name="title"
              label="Title"
              rules={[
                {
                  required: true,
                  message: 'Please input feedback title!',
                  min: 3
                }
              ]}
            >
              <Input
                prefix={<FileTextOutlined className="site-form-item-icon" />}
                placeholder="Feedback Title"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
          <Col span={24}>
            <Form.Item
              name="content"
              label="Content"
              rules={[
                {
                  required: true,
                  message: 'Please input feedback content!',
                  min: 10
                }
              ]}
            >
              <Input.TextArea
                rows={6}
                placeholder="Feedback Content"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
          <Col span={24}>
            <Form.Item
              name="status"
              label="Status"
              rules={[
                {
                  required: true,
                  message: 'Please select a status!'
                }
              ]}
            >
              <Select placeholder="Select Status">
                <Select.Option value="pending">Pending</Select.Option>
                <Select.Option value="resolved">Resolved</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
          <Col span={24}>
            <Button
              type="primary"
              htmlType="submit"
              className="login-form-button"
              loading={loading}
            >
              {feedback ? 'Update Feedback' : 'Create Feedback'}
            </Button>
          </Col>
        </Row>
      </Form>
    </>
  );
}

export default FeedbackForm;
