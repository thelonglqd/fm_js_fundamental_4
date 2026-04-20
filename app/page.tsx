export default function Home() {
  return (
    <main className="max-w-7xl flex flex-col items-center justify-center">
      <h1 className="font-bold text-3xl text-center">
        SPLI <br></br> TTER
      </h1>
      <section className="bg-white rounded-lg p-8">
        <form action="">
          <label htmlFor="bill">Bill</label>
          <input
            type="text"
            id="bill"
          />
        </form>
      </section>
    </main>
  )
}
