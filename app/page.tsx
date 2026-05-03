import AppLogo from '@/components/AppLogo'
import SharingResult from '@/components/SharingResult'
import TipForm from '@/components/TipForm'

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center justify-center">
      <AppLogo />

      <div className="bg-white w-full rounded-t-xl p-8">
        <TipForm />
        <SharingResult />
      </div>
    </main>
  )
}
