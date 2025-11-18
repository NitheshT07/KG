const Loan = require('../models/Loan');
const LoanType = require('../models/LoanType');
const User = require('../models/userModel');
const nodemailer = require('nodemailer');

// Configure nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const LOAN_COMPANY_EMAIL = process.env.LOAN_COMPANY_EMAIL || 'yuvaraj.pa05@gmail.com';

// Apply for loan
exports.applyForLoan = async (req, res) => {
  try {
    const { employeeId, loanType, amount, purpose, tenure, documents } = req.body;
    
    const employee = await User.findOne({ 
      employeeId: employeeId,
      role: 'Employee'
    });

    if (!employee) {
      return res.status(404).json({ 
        success: false,
        message: 'Employee not found with this Employee ID' 
      });
    }

    const loan = new Loan({
      employee: employee._id,
      employeeId: employeeId,
      loanType,
      amount,
      purpose,
      tenure,
      documents: documents || []
    });

    await loan.save();
    await loan.populate('employee', 'firstName lastName email employeeId department employeePosition salary');

    res.status(201).json({
      success: true,
      message: 'Loan application submitted successfully',
      loan: {
        _id: loan._id,
        employee: {
          firstName: employee.firstName,
          lastName: employee.lastName,
          employeeId: employee.employeeId,
          department: employee.department,
          employeePosition: employee.employeePosition,
          email: employee.email
        },
        loanType: loan.loanType,
        amount: loan.amount,
        purpose: loan.purpose,
        tenure: loan.tenure,
        status: loan.status,
        createdAt: loan.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Get employee's loans
exports.getMyLoans = async (req, res) => {
  try {
    const { employeeId } = req.params;
    
    const employee = await User.findOne({ 
      employeeId: employeeId,
      role: 'Employee' 
    });

    if (!employee) {
      return res.status(404).json({ 
        success: false,
        message: 'Employee not found' 
      });
    }

    const loans = await Loan.find({ employee: employee._id })
      .populate('employee', 'firstName lastName employeeId department employeePosition')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      employee: {
        firstName: employee.firstName,
        lastName: employee.lastName,
        employeeId: employee.employeeId,
        department: employee.department,
        position: employee.employeePosition
      },
      loans
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Get pending loans
exports.getPendingLoans = async (req, res) => {
  try {
    console.log('📋 getPendingLoans endpoint called')
    const loans = await Loan.find({ status: 'pending' })
      .populate('employee', 'firstName lastName email employeeId department employeePosition salary startDate')
      .sort({ createdAt: -1 });
    
    console.log('✅ Pending loans found:', loans.length)

    const formattedLoans = loans.map(loan => {
      try {
        if (!loan.employee) {
          return {
            _id: loan._id,
            employee: {
              firstName: 'N/A',
              lastName: 'N/A',
              fullName: 'Employee Record Deleted',
              employeeId: loan.employeeId || 'N/A',
              email: 'N/A',
              department: 'N/A',
              position: 'N/A',
              salary: 0,
              startDate: null
            },
            loanType: loan.loanType,
            amount: loan.amount,
            purpose: loan.purpose,
            tenure: loan.tenure,
            createdAt: loan.createdAt
          }
        }
        
        return {
          _id: loan._id,
          employee: {
            firstName: loan.employee.firstName || 'N/A',
            lastName: loan.employee.lastName || 'N/A',
            fullName: `${loan.employee.firstName || ''} ${loan.employee.lastName || ''}`.trim(),
            employeeId: loan.employee.employeeId || 'N/A',
            email: loan.employee.email || 'N/A',
            department: loan.employee.department || 'N/A',
            position: loan.employee.employeePosition || 'N/A',
            salary: loan.employee.salary || 0,
            startDate: loan.employee.startDate
          },
          loanType: loan.loanType,
          amount: loan.amount,
          purpose: loan.purpose,
          tenure: loan.tenure,
          createdAt: loan.createdAt
        }
      } catch (mapErr) {
        console.error('❌ Error mapping pending loan:', mapErr)
        return null
      }
    }).filter(loan => loan !== null)
    
    res.json({
      success: true,
      loans: formattedLoans
    });
  } catch (error) {
    console.error('❌ getPendingLoans error:', error.message, error.stack)
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};// Get all loans (Admin)
exports.getAllLoans = async (req, res) => {
  try {
    console.log('📋 getAllLoans endpoint called')
    
    // First, get all loans without populate to check if there are any
    const rawLoans = await Loan.find().sort({ createdAt: -1 });
    console.log('✅ Total loans in DB:', rawLoans.length)
    
    if (rawLoans.length === 0) {
      return res.json({
        success: true,
        loans: []
      });
    }

    // Now populate safely
    const loans = await Loan.find()
      .populate({
        path: 'employee',
        select: 'firstName lastName employeeId department employeePosition email',
        options: { lean: true }
      })
      .sort({ createdAt: -1 })
      .lean();

    console.log('✅ Populated loans:', loans.length)

    const formattedLoans = loans.map((loan, index) => {
      try {
        console.log(`🔍 Processing loan ${index + 1}:`, {
          _id: loan._id,
          employeeId: loan.employeeId,
          hasEmployee: !!loan.employee,
          employee: loan.employee
        })

        // Handle case where employee is null
        if (!loan.employee) {
          return {
            _id: loan._id,
            employee: {
              fullName: 'Employee Record Deleted',
              employeeId: loan.employeeId || 'N/A',
              firstName: 'N/A',
              lastName: 'N/A',
              department: 'N/A',
              position: 'N/A',
              email: 'N/A'
            },
            loanType: loan.loanType,
            amount: loan.amount,
            purpose: loan.purpose,
            tenure: loan.tenure,
            status: loan.status,
            createdAt: loan.createdAt,
            reviewedAt: loan.reviewedAt
          }
        }

        // Normal case
        return {
          _id: loan._id,
          employee: {
            firstName: loan.employee.firstName || 'N/A',
            lastName: loan.employee.lastName || 'N/A',
            fullName: `${loan.employee.firstName || ''} ${loan.employee.lastName || ''}`.trim() || 'Unknown',
            employeeId: loan.employee.employeeId || 'N/A',
            department: loan.employee.department || 'N/A',
            position: loan.employee.employeePosition || 'N/A',
            email: loan.employee.email || 'N/A'
          },
          loanType: loan.loanType,
          amount: loan.amount,
          purpose: loan.purpose,
          tenure: loan.tenure,
          status: loan.status,
          createdAt: loan.createdAt,
          reviewedAt: loan.reviewedAt
        }
      } catch (mapErr) {
        console.error('❌ Error mapping loan:', mapErr.message, loan._id)
        return null
      }
    }).filter(loan => loan !== null)

    console.log('✅ Final formatted loans count:', formattedLoans.length)

    res.json({
      success: true,
      loans: formattedLoans
    });
  } catch (error) {
    console.error('❌ getAllLoans error:', error.message)
    console.error('❌ Stack:', error.stack)
    res.status(500).json({
      success: false,
      message: error.message,
      errorDetails: process.env.NODE_ENV === 'development' ? error.toString() : undefined
    });
  }
};

// Update loan status
exports.updateLoanStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const loanId = req.params.id;

    const loan = await Loan.findById(loanId)
      .populate('employee', 'firstName lastName email employeeId department employeePosition salary startDate');

    if (!loan) {
      return res.status(404).json({ 
        success: false,
        message: 'Loan not found' 
      });
    }

    loan.status = status;
    loan.adminNotes = adminNotes;
    loan.reviewedAt = new Date();

    await loan.save();

    console.log('\n=== LOAN STATUS UPDATED ===');
    console.log('📋 Status:', status);
    console.log('👤 Employee:', `${loan.employee.firstName} ${loan.employee.lastName}`);
    console.log('💰 Loan Type:', loan.loanType);
    console.log('💵 Amount:', loan.amount);

    // Send email to LOAN COMPANY only when approved
    if (status === 'approved' && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        console.log('📧 Sending loan details to loan company:', LOAN_COMPANY_EMAIL);
        
        const mailOptions = {
          from: `HR Management System <${process.env.EMAIL_USER}>`,
          to: LOAN_COMPANY_EMAIL,
          subject: `🏦 New Loan Approved - ${loan.employee.firstName} ${loan.employee.lastName} - ${loan.loanType}`,
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <meta charset="utf-8">
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 700px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #2E8B57, #3CB371); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
                .section { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2E8B57; }
                .approved-badge { background: #2E8B57; color: white; padding: 10px 20px; border-radius: 20px; display: inline-block; font-weight: bold; }
                .detail-row { display: flex; justify-content: space-between; margin: 8px 0; padding: 5px 0; border-bottom: 1px solid #eee; }
                .detail-label { font-weight: bold; color: #555; width: 40%; }
                .detail-value { color: #2E8B57; font-weight: bold; width: 60%; }
                .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
                .action-required { background: #fff3cd; border: 2px solid #ffc107; padding: 15px; border-radius: 8px; margin: 20px 0; }
              </style>
            </head>
            <body>
              <div class="header">
                <h1>🏦 New Loan Application Approved</h1>
                <p>Employee loan application ready for processing</p>
              </div>
              
              <div class="content">
                <div style="text-align: center; margin: 25px 0;">
                  <span class="approved-badge">READY FOR PROCESSING</span>
                </div>
                
                <div class="action-required">
                  <h3 style="color: #856404; margin-top: 0;">📋 Action Required</h3>
                  <p style="margin: 0;">Please process this loan application and contact the employee for further steps.</p>
                </div>
                
                <div class="section">
                  <h3 style="color: #2E8B57; margin-top: 0;">👤 Employee Information</h3>
                  <div class="detail-row"><span class="detail-label">Full Name:</span><span class="detail-value">${loan.employee.firstName} ${loan.employee.lastName}</span></div>
                  <div class="detail-row"><span class="detail-label">Employee ID:</span><span class="detail-value">${loan.employee.employeeId}</span></div>
                  <div class="detail-row"><span class="detail-label">Email:</span><span class="detail-value">${loan.employee.email}</span></div>
                  <div class="detail-row"><span class="detail-label">Department:</span><span class="detail-value">${loan.employee.department}</span></div>
                  <div class="detail-row"><span class="detail-label">Position:</span><span class="detail-value">${loan.employee.employeePosition}</span></div>
                  ${loan.employee.salary ? `<div class="detail-row"><span class="detail-label">Salary:</span><span class="detail-value">₹${loan.employee.salary.toLocaleString('en-IN')}</span></div>` : ''}
                  ${loan.employee.startDate ? `<div class="detail-row"><span class="detail-label">Start Date:</span><span class="detail-value">${new Date(loan.employee.startDate).toLocaleDateString('en-IN')}</span></div>` : ''}
                </div>
                
                <div class="section">
                  <h3 style="color: #2E8B57; margin-top: 0;">💰 Loan Application Details</h3>
                  <div class="detail-row"><span class="detail-label">Loan Type:</span><span class="detail-value">${loan.loanType.toUpperCase()}</span></div>
                  <div class="detail-row"><span class="detail-label">Loan Amount:</span><span class="detail-value">₹${loan.amount.toLocaleString('en-IN')}</span></div>
                  <div class="detail-row"><span class="detail-label">Purpose:</span><span class="detail-value">${loan.purpose}</span></div>
                  <div class="detail-row"><span class="detail-label">Tenure:</span><span class="detail-value">${loan.tenure} months</span></div>
                  <div class="detail-row"><span class="detail-label">Application Date:</span><span class="detail-value">${new Date(loan.createdAt).toLocaleDateString('en-IN')}</span></div>
                  <div class="detail-row"><span class="detail-label">Approval Date:</span><span class="detail-value">${new Date(loan.reviewedAt).toLocaleDateString('en-IN')}</span></div>
                </div>
                
                ${adminNotes ? `
                <div class="section">
                  <h3 style="color: #2E8B57; margin-top: 0;">📝 Admin Notes</h3>
                  <p>${adminNotes}</p>
                </div>
                ` : ''}
                
                <div class="footer">
                  <p><strong>Best regards,</strong><br>HR Management System<br>Automated Loan Approval System</p>
                  <p style="font-size: 12px; color: #999;">This loan application has been approved and is ready for processing.</p>
                </div>
              </div>
            </body>
            </html>
          `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Loan details sent to loan company successfully!');
        console.log('📨 Message ID:', info.messageId);
        
      } catch (emailError) {
        console.log('❌ Email to loan company failed:', emailError.message);
      }
    }

    res.json({
      success: true,
      message: `Loan ${status} successfully`,
      email_sent_to_company: status === 'approved' && !!(process.env.EMAIL_USER && process.env.EMAIL_PASS)
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// Get all loan types
exports.getLoanTypes = async (req, res) => {
  try {
    const loanTypes = await LoanType.find();
    
    res.json({
      success: true,
      loanTypes
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};


// Delete loan application (only if status is pending)
exports.deleteLoan = async (req, res) => {
  try {
    const { employeeId, loanId } = req.params;

    console.log('Delete request:', { employeeId, loanId });

    // Find employee
    const employee = await User.findOne({ 
      employeeId: employeeId,
      role: 'Employee' 
    });

    if (!employee) {
      return res.status(404).json({ 
        success: false,
        message: 'Employee not found' 
      });
    }

    // Find loan
    const loan = await Loan.findOne({
      _id: loanId,
      employee: employee._id
    });

    if (!loan) {
      return res.status(404).json({ 
        success: false,
        message: 'Loan application not found' 
      });
    }

    // Check if loan can be deleted (only pending loans)
    if (loan.status !== 'pending') {
      return res.status(400).json({ 
        success: false,
        message: 'Cannot delete loan. Loan has already been processed by admin.' 
      });
    }

    // Delete the loan
    await Loan.findByIdAndDelete(loanId);

    console.log('Loan deleted successfully:', loanId);

    res.json({
      success: true,
      message: 'Loan application deleted successfully'
    });
  } catch (error) {
    console.error('Delete loan error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};