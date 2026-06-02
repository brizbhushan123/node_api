import { Router } from 'express';
import * as ctrl from '../../controllers/case.controller';
import { requireAuth, checkActiveSubscription, isOrgOrEmployee } from '../../middlewares/auth.middleware';
import { caseUpload } from '../../config/multer';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();

router.use(requireAuth);

router.get('/', isOrgOrEmployee, asyncHandler(ctrl.getCases));
router.post('/', checkActiveSubscription, asyncHandler(ctrl.createCase));
router.post('/withdraw-registered-cases', asyncHandler(ctrl.withdrawCase));
router.post('/registered-cases-draft', asyncHandler(ctrl.moveToDraft));
router.post('/assign-company-user', asyncHandler(ctrl.assignCompanyUser));

// Notes
router.post('/add-notes', caseUpload.array('files', 10), asyncHandler(ctrl.addCaseNotes));

// Actors
router.post('/actors/add-instigator', caseUpload.array('files', 10), asyncHandler(ctrl.addInstigator));
router.post('/actors/add-victim', caseUpload.array('files', 10), asyncHandler(ctrl.addVictim));

export { router as caseRouter };
