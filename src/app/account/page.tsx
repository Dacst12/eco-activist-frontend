import { MyEvents } from '@/widgets/my-events'
import { VolunteerOverview } from '@/widgets/volunteer-overview'

export default function AccountPage() {
  return (
    <VolunteerOverview
      active={<MyEvents section="active" preview />}
      history={<MyEvents section="history" preview />}
    />
  )
}
