/**
 * Migration script: Adds prefix_code to all existing organization profiles
 * and backfills prefixCaseId on all register_case documents.
 */
import 'dotenv/config';
import mongoose from 'mongoose';
import { ProfileModel } from '../src/models/profile.model';
import { RegisterCaseModel } from '../src/models/register-case.model';

async function migrate() {
  const uri = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/incursus';
  await mongoose.connect(uri);
  console.log('Connected for migration');

  // Backfill prefixCaseId where missing
  const casesWithoutPrefix = await RegisterCaseModel.find({ prefixCaseId: { $in: [null, ''] } }).lean();
  console.log(`Found ${casesWithoutPrefix.length} cases without prefixCaseId`);

  for (const c of casesWithoutPrefix) {
    const orgProfile = await ProfileModel.findOne({ authId: c.organizationAuthId }).lean();
    const prefix = orgProfile?.prefix_code ?? '';
    const prefixId = `${prefix}${c.prefixCaseNumber ?? c.caseAutoId ?? ''}`;
    await RegisterCaseModel.updateOne({ _id: c._id }, { prefixCaseId: prefixId });
  }

  console.log('Migration complete');
  await mongoose.disconnect();
}

migrate().catch((err) => {
  console.error(err);
  process.exit(1);
});
