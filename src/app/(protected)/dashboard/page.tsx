import { SubscriptionEntitlementQuery } from '@/convex/query.config'
import { combinedSlug } from '@/lib/utils'
import { redirect } from 'next/navigation'

export default async function page() {
    const { entitlement, profileName } = await SubscriptionEntitlementQuery()
    if(!entitlement._valueJSON) {
        // redirect(`/billing/${combinedSlug(profileName!)}`) // Redirect to pricing page if the user does not have an entitlement
        redirect(`/dashboard/${combinedSlug(profileName!)}`) 
    }
    redirect(`/dashboard/${combinedSlug(profileName!)}`) // Redirect to dashboard if the user has an entitlement
}
