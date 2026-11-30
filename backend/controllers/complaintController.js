const Complaint = require('../models/Complaint');
const { generateReferenceNumber } = require('../utils/referenceGenerator');

// @desc    Register a new cybercrime complaint
// @route   POST /api/complaints
// @access  Private
exports.createComplaint = async (req, res) => {
  try {
    const {
      victimName,
      email,
      mobile,
      incidentCategory,
      incidentDate,
      incidentTime,
      location,
      description,
      financialLoss,
      transactionId,
      bankName,
      suspectDetails,
    } = req.body;

    if (!incidentCategory || !incidentDate || !description) {
      return res.status(400).json({
        success: false,
        message: 'Category, incident date, and detailed description are mandatory',
      });
    }

    const complaintId = generateReferenceNumber();

    // Map uploaded files
    const evidenceFiles = (req.files || []).map((file) => ({
      originalName: file.originalname,
      filename: file.filename,
      path: `/uploads/${file.filename}`,
      mimeType: file.mimetype,
      size: file.size,
      uploadedAt: new Date(),
    }));

    const complaint = await Complaint.create({
      userId: req.user._id,
      complaintId,
      personalDetails: {
        fullName: victimName || req.user.name,
        email: email || req.user.email,
        mobile: mobile || req.user.mobile,
      },
      incidentCategory,
      incidentDate: new Date(incidentDate),
      incidentTime: incidentTime || '',
      location: location || '',
      description,
      financialLoss: Number(financialLoss) || 0,
      transactionId: transactionId || '',
      bankName: bankName || '',
      suspectDetails: suspectDetails || '',
      evidenceFiles,
      status: 'Submitted',
      statusHistory: [
        {
          status: 'Submitted',
          remarks: 'Complaint successfully submitted by user to CyberShield portal.',
          updatedAt: new Date(),
          updatedBy: 'System',
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      complaintId: complaint.complaintId,
      complaint,
    });
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error processing complaint submission',
    });
  }
};

// @desc    Get complaints submitted by the authenticated user
// @route   GET /api/complaints
// @access  Private
exports.getUserComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    console.error('Get user complaints error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving complaints',
    });
  }
};

// @desc    Get complaint by ID
// @route   GET /api/complaints/:id
// @access  Private
exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint record not found',
      });
    }

    // Verify ownership or admin
    if (
      complaint.userId.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: You do not have permission to view this complaint',
      });
    }

    res.status(200).json({
      success: true,
      complaint,
    });
  } catch (error) {
    console.error('Get complaint error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving complaint details',
    });
  }
};

// @desc    Track complaint by reference number (Public / Semi-public)
// @route   GET /api/complaints/track/:reference
// @access  Public
exports.trackComplaint = async (req, res) => {
  try {
    const { reference } = req.params;
    const cleanRef = reference.trim().toUpperCase();

    const complaint = await Complaint.findOne({ complaintId: cleanRef });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: `No complaint found with Reference ID: ${cleanRef}`,
      });
    }

    res.status(200).json({
      success: true,
      data: {
        complaintId: complaint.complaintId,
        category: complaint.incidentCategory,
        incidentDate: complaint.incidentDate,
        createdAt: complaint.createdAt,
        status: complaint.status,
        statusHistory: complaint.statusHistory,
        adminRemarks: complaint.adminRemarks,
        financialLoss: complaint.financialLoss,
        victimName: complaint.personalDetails.fullName,
        hasEvidence: complaint.evidenceFiles.length > 0,
        evidenceCount: complaint.evidenceFiles.length,
      },
    });
  } catch (error) {
    console.error('Track complaint error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error looking up complaint tracking',
    });
  }
};

// @desc    Update complaint status & administrative remarks
// @route   PUT /api/complaints/:id/status
// @access  Private (Admin only)
exports.updateComplaintStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const validStatuses = ['Submitted', 'Under Review', 'In Progress', 'Resolved'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint status provided',
      });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint record not found',
      });
    }

    complaint.status = status;
    if (remarks) {
      complaint.adminRemarks = remarks;
    }

    complaint.statusHistory.push({
      status,
      remarks: remarks || `Status updated to ${status} by CyberShield Administrator`,
      updatedAt: new Date(),
      updatedBy: req.user.name || 'Admin',
    });

    await complaint.save();

    res.status(200).json({
      success: true,
      message: `Complaint status updated to ${status}`,
      complaint,
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating complaint status',
    });
  }
};
