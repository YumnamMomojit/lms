import { auth } from '@clerk/nextjs/server';
import { getUserCompanions } from './actions/companion.actions';

// These are placeholder plan names. I will replace them with the actual plan IDs
// once they are provided by the user.
const PRO_PLAN = 'Pro Companion';
const CORE_LEARNER_PLAN = 'Core Learner';
const BASIC_PLAN = 'Basic';

export const checkSubscription = async () => {
  const { sessionClaims } = auth();

  if (!sessionClaims) {
    return { hasSubscription: false, plan: null };
  }

  // In a real scenario, you would get the plan from the user's subscription metadata.
  // For now, we'll assume the plan is stored in the session claims.
  // This part will need to be updated once the user provides the plan details.
  const plan = sessionClaims.metadata?.plan as string || BASIC_PLAN;

  return {
    hasSubscription: plan === PRO_PLAN || plan === CORE_LEARNER_PLAN,
    plan,
  };
};

export const getCompanionCreationPermissions = async () => {
  const { plan } = await checkSubscription();
  const userCompanions = await getUserCompanions();
  const companionCount = userCompanions.length;

  if (plan === PRO_PLAN) {
    return { canCreate: true, limit: -1 }; // -1 for unlimited
  }

  if (plan === CORE_LEARNER_PLAN) {
    return { canCreate: companionCount < 5, limit: 5 };
  }

  // Basic plan
  return { canCreate: companionCount < 1, limit: 1 };
};
