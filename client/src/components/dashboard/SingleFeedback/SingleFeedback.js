import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardHOC from '../DashboardHOC';
import PageHeader from '../PageHeader';
import FeedbackForm from '../form/FeedbackForm';
import { useHistory, useParams } from 'react-router-dom';

const SingleFeedback = () => {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const history = useHistory();
  const { id } = useParams();

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await axios.get(`/api/feedback/single/${id}`);
      setFeedback(response.data.data);
    } catch (error) {
      console.error('Error fetching feedback:', error);
    }
  };

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await axios.patch('/api/feedback/edit', { _id: id, ...values });
      history.push('/dashboard/feedbacks');
    } catch (error) {
      console.error('Error updating feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!feedback) {
    return <div>Loading...</div>;
  }

  return (
    <DashboardHOC>
      <div className="container-fluid">
        <PageHeader title="Edit Feedback" />
        <div className="row">
          <div className="col-md-12">
            <div className="card">
              <div className="card-body">
                <FeedbackForm feedback={feedback} onFinish={onFinish} loading={loading} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardHOC>
  );
};

export default SingleFeedback;
