import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import DashboardHOC from './DashboardHOC';
import PageHeader from './PageHeader';
import UserTable from './table/UserTable';

const FeedbackListPage = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  useEffect(() => {
    if (statusFilter === 'all') {
      setFilteredFeedbacks(feedbacks);
    } else {
      setFilteredFeedbacks(feedbacks.filter(f => f.status === statusFilter));
    }
  }, [feedbacks, statusFilter]);

  const fetchFeedbacks = async () => {
    try {
      const response = await axios.get('/api/feedback');
      setFeedbacks(response.data.data);
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        await axios.delete(`/api/feedback/delete/${id}`);
        fetchFeedbacks();
      } catch (error) {
        console.error('Error deleting feedback:', error);
      }
    }
  };

  const columns = [
    { field: 'title', headerName: 'Title', width: 300 },
    { field: 'status', headerName: 'Status', width: 150 },
    { field: 'createdAt', headerName: 'Created At', width: 200 },
    { 
      field: 'actions', 
      headerName: 'Actions', 
      width: 200,
      renderCell: (params) => (
        <div>
          <Link to={`/dashboard/feedback/${params.row._id}`} className="btn btn-primary mr-2">
            Edit
          </Link>
          <button onClick={() => handleDelete(params.row._id)} className="btn btn-danger">
            Delete
          </button>
        </div>
      )
    }
  ];

  return (
    <DashboardHOC>
      <div className="container-fluid">
        <PageHeader title="Customer Feedback Management" />
        <div className="row">
          <div className="col-md-12">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Link to="/dashboard/add-new-feedback" className="btn btn-success">
                    Add New Feedback
                  </Link>
                  <div className="form-group">
                    <label htmlFor="statusFilter" className="mr-2">Filter by status:</label>
                    <select 
                      id="statusFilter"
                      className="form-control"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <option value="all">All</option>
                      <option value="pending">Pending</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>
                </div>
                <UserTable columns={columns} rows={filteredFeedbacks} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardHOC>
  );
};

export default FeedbackListPage;
