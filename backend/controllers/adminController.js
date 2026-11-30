const Complaint = require('../models/Complaint');
const User = require('../models/User');

// @desc    Get administrative dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private (Admin only)
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalComplaints = await Complaint.countDocuments();
    const pendingComplaints = await Complaint.countDocuments({ status: 'Submitted' });
    const underReviewComplaints = await Complaint.countDocuments({ status: 'Under Review' });
    const inProgressComplaints = await Complaint.countDocuments({ status: 'In Progress' });
    const resolvedComplaints = await Complaint.countDocuments({ status: 'Resolved' });

    // Financial loss aggregate
    const lossAggregate = await Complaint.aggregate([
      {
        $group: {
          _id: null,
          totalLoss: { $sum: '$financialLoss' },
        },
      },
    ]);
    const totalFinancialLoss = lossAggregate.length > 0 ? lossAggregate[0].totalLoss : 0;

    // Breakdown by category
    const categoryBreakdown = await Complaint.aggregate([
      {
        $group: {
          _id: '$incidentCategory',
          count: { $sum: 1 },
          loss: { $sum: '$financialLoss' },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // Recent 5 complaints
    const recentComplaints = await Complaint.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('complaintId personalDetails incidentCategory status financialLoss createdAt');

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalComplaints,
        pendingComplaints,
        underReviewComplaints,
        inProgressComplaints,
        resolvedComplaints,
        totalFinancialLoss,
      },
      categoryBreakdown,
      recentComplaints,
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving admin statistics',
    });
  }
};

// @desc    Get all complaints with filters and search
// @route   GET /api/admin/complaints
// @access  Private (Admin only)
exports.getAllComplaints = async (req, res) => {
  try {
    const { status, category, search, page = 1, limit = 50 } = req.query;

    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (category && category !== 'all') {
      query.incidentCategory = category;
    }

    if (search) {
      query.$or = [
        { complaintId: { $regex: search, $options: 'i' } },
        { 'personalDetails.fullName': { $regex: search, $options: 'i' } },
        { 'personalDetails.email': { $regex: search, $options: 'i' } },
        { transactionId: { $regex: search, $options: 'i' } },
      ];
    }

    const complaints = await Complaint.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Complaint.countDocuments(query);

    res.status(200).json({
      success: true,
      count: complaints.length,
      total,
      page: Number(page),
      complaints,
    });
  } catch (error) {
    console.error('Admin get all complaints error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving complaints list',
    });
  }
};

// @desc    Get all registered users
// @route   GET /api/admin/users
// @access  Private (Admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error('Admin get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving users list',
    });
  }
};

// @desc    Update complaint details and remarks
// @route   PUT /api/admin/complaints/:id
// @access  Private (Admin only)
exports.updateComplaintAdmin = async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint record not found',
      });
    }

    if (status) {
      complaint.status = status;
      complaint.statusHistory.push({
        status,
        remarks: adminRemarks || `Status marked as ${status} by Administrator`,
        updatedAt: new Date(),
        updatedBy: req.user.name,
      });
    }

    if (adminRemarks !== undefined) {
      complaint.adminRemarks = adminRemarks;
    }

    await complaint.save();

    res.status(200).json({
      success: true,
      message: 'Complaint updated successfully',
      complaint,
    });
  } catch (error) {
    console.error('Admin update complaint error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating complaint',
    });
  }
};
