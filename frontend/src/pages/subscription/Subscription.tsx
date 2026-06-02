import { useQuery } from '@tanstack/react-query';
import { CreditCard, CheckCircle, Calendar, Users, Briefcase } from 'lucide-react';
import client from '../../api/client';
import { profileApi } from '../../api/profile';
import type { ApiResponse } from '../../types';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { formatDate } from '../../utils/formatters';

interface Plan {
  _id: string;
  planName: string;
  monthlyAmount: number;
  yearlyAmount: number;
  numberOfCompanyUsers: number;
  numberOfEmployeeUsers: number;
  isAccessCaseModule: boolean;
  isAccessThreatModule: boolean;
  isOrganizationPlan: boolean;
  isTrail: boolean;
  trailDays?: number;
  status: number;
}

interface ActiveSub {
  _id: string;
  planId: string;
  amount: number;
  startDate: string;
  endDate: string;
  isPaid: boolean;
  status: boolean;
  paymentMethod: string;
}

interface SubscriptionInfo {
  isActivePlan: boolean;
  plans: Plan[];
  activeSubs: ActiveSub[];
  isAccessThreatModule: boolean;
}

export function Subscription() {
  const { data: info, isLoading: infoLoading } = useQuery({
    queryKey: ['subscription-info'],
    queryFn: () => profileApi.subscriptionInfo().then(r => r.data.data as SubscriptionInfo),
  });

  const { data: allPlans, isLoading: plansLoading } = useQuery({
    queryKey: ['subscription-plans'],
    queryFn: () => client.get<ApiResponse<Plan[]>>('/subscription/').then(r => r.data.data ?? []),
  });

  if (infoLoading || plansLoading) return <LoadingSpinner />;

  const activeSub = info?.activeSubs?.[0];
  const activePlan = info?.plans?.[0];

  return (
    <div className="max-w-4xl space-y-6">

      {/* Current subscription */}
      {activeSub && activePlan ? (
        <div className="card">
          <h2 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary-600" /> Current Subscription
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-gray-500">Plan</p>
              <p className="font-semibold text-gray-900">{activePlan.planName}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Status</p>
              <span className={`badge ${activeSub.status ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                {activeSub.status ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div>
              <p className="text-xs text-gray-500 flex items-center gap-1"><Calendar className="h-3 w-3" />Start</p>
              <p className="text-sm font-medium text-gray-700">{formatDate(activeSub.startDate)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 flex items-center gap-1"><Calendar className="h-3 w-3" />Expires</p>
              <p className="text-sm font-medium text-gray-700">{formatDate(activeSub.endDate)}</p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="h-4 w-4 text-primary-500" />
              Up to <strong>{activePlan.numberOfCompanyUsers}</strong> company users
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="h-4 w-4 text-green-500" />
              Up to <strong>{activePlan.numberOfEmployeeUsers}</strong> employees
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Briefcase className="h-4 w-4 text-blue-500" />
              Case module: {activePlan.isAccessCaseModule ? <span className="text-green-600 font-medium">Yes</span> : <span className="text-red-500">No</span>}
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Briefcase className="h-4 w-4 text-orange-500" />
              Threat module: {activePlan.isAccessThreatModule ? <span className="text-green-600 font-medium">Yes</span> : <span className="text-red-500">No</span>}
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <CreditCard className="h-4 w-4 text-gray-400" />
              {activeSub.paymentMethod} · ${activeSub.amount}/yr
            </div>
          </div>
        </div>
      ) : (
        <div className="card text-center py-8 text-gray-500">
          <CreditCard className="h-10 w-10 mx-auto mb-3 text-gray-300" />
          <p className="font-medium">No active subscription</p>
          <p className="text-sm text-gray-400 mt-1">Choose a plan below to get started</p>
        </div>
      )}

      {/* Available plans */}
      {allPlans && allPlans.length > 0 && (
        <div>
          <h2 className="text-base font-semibold text-gray-900 mb-4">Available Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {allPlans.filter(p => p.status === 1).map(plan => {
              const isCurrent = activePlan?._id === plan._id;
              const isPopular = plan.planName === 'Professional';
              return (
                <div key={plan._id} className={`card flex flex-col ${isPopular ? 'border-primary-300 ring-1 ring-primary-300' : ''}`}>
                  {isPopular && <span className="badge bg-primary-600 text-white mb-3 w-fit">Popular</span>}
                  {plan.isTrail && <span className="badge bg-purple-100 text-purple-700 mb-2 w-fit">{plan.trailDays}-day trial</span>}
                  <h3 className="text-lg font-semibold text-gray-900">{plan.planName}</h3>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    ${plan.monthlyAmount}<span className="text-sm font-normal text-gray-500">/mo</span>
                  </p>
                  <p className="text-xs text-gray-400">${plan.yearlyAmount}/yr billed annually</p>

                  <ul className="mt-4 space-y-2 flex-1 text-sm text-gray-600">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0" />{plan.numberOfCompanyUsers} company users</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0" />{plan.numberOfEmployeeUsers} employees</li>
                    {plan.isAccessCaseModule && <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0" />Case management</li>}
                    {plan.isAccessThreatModule && <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0" />Threat module</li>}
                    {plan.isOrganizationPlan && <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0" />Organisation plan</li>}
                  </ul>

                  <button
                    disabled={isCurrent}
                    className={`mt-6 btn w-full justify-center ${isCurrent ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : isPopular ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {isCurrent ? 'Current Plan' : 'Select Plan'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
