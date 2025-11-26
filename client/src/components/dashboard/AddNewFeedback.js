import React, { useState } from 'react';
import axios from 'axios';
import DashboardHOC from './DashboardHOC';
import PageHeader from './PageHeader';
import FeedbackForm from './form/FeedbackForm';
import { useHistory } from 'react-router-dom';

const AddNewFeedback = () => {
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await axios.post('/api/feedback/create', values);
      history.push('/dashboard/feedbacks');
    } catch (error) {
      console.error('Error creating feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardHOC>
      <div className="container-fluid">
        <PageHeader title="Add New Feedback" />
        <div className="row">
          <div className="col-md-12">
            <div className="card">
              <div className="card-body">
                <FeedbackForm onFinish={onFinish} loading={loading} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardHOC>
  );
};

export default AddNewFeedback;
