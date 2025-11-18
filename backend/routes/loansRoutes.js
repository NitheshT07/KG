const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');

// Employee routes
router.post('/apply', loanController.applyForLoan);
router.get('/my-loans/:employeeId', loanController.getMyLoans);

// Admin routes
router.get('/admin/pending', loanController.getPendingLoans);
router.get('/admin/all', loanController.getAllLoans);
router.put('/admin/:id/status', loanController.updateLoanStatus);

// Public routes
router.get('/types', loanController.getLoanTypes);

router.delete('/:loanId/employee/:employeeId', loanController.deleteLoan);

module.exports = router;