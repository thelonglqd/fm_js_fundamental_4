import AppLogo from '@/components/AppLogo'
import SharingResult from '@/components/SharingResult'
import TipForm from '@/components/TipForm'

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl flex flex-col items-center justify-center">
      <AppLogo />

      <div className="bg-white w-full rounded-xl p-8 lg:grid lg:grid-cols-2 lg:gap-8 shadow-2xl">
        <TipForm />
        <SharingResult />
      </div>
    </main>
  )
}
