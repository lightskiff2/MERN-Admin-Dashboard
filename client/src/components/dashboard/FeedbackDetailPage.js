import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import DashboardHOC from './DashboardHOC';
import PageHeader from './PageHeader';
import { Button, Card, Typography, Space, Tag } from 'antd';

const { Title, Text } = Typography;

const FeedbackDetailPage = () => {
  const { id } = useParams();
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/feedback/single/${id}`);
        setFeedback(response.data);
      } catch (error) {
        console.error('Error fetching feedback:', error);
      }
    };

    fetchFeedback();
  }, [id]);

  if (!feedback) {
    return <div>Loading...</div>;
  }

  return (
    <div className="feedback-detail">
      <PageHeader title="Feedback Detail" />
      <Card style={{ marginTop: 20 }}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div>
            <Title level={4}>From: {feedback.userName}</Title>
            <Text type="secondary">Submitted on: {new Date(feedback.createdAt).toLocaleString()}</Text>
          </div>
          <div>
            <Title level={4}>Feedback:</Title>
            <Text>{feedback.feedback}</Text>
          </div>
          {feedback.screenshot && (
            <div>
              <Title level={4}>Screenshot:</Title>
              <img src={feedback.screenshot} alt="Feedback Screenshot" style={{ maxWidth: '100%', maxHeight: '500px' }} />
            </div>
          )}
          <div>
            <Title level={4}>Status:</Title>
            <Tag color={feedback.status === 'resolved' ? 'green' : 'red'}>
              {feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1)}
            </Tag>
          </div>
          <Button onClick={() => window.history.back()} type="primary">
            Back to List
          </Button>
        </Space>
      </Card>
    </div>
  );
};

export default DashboardHOC(FeedbackDetailPage);