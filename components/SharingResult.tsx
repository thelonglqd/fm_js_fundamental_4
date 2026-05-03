export default function SharingResult() {
  return (
    <section className="bg-neutral-green-900 text-white rounded-lg w-full mt-8 p-8 lg:flex lg:flex-col lg:justify-between">
      <div>
        <div className="flex justify-between items-center">
          <div>
            <p className="font-bold text-lg">Tip amount</p>
            <p className="text-neutral-green-200/50">
              / person
            </p>
          </div>
          <p className="text-3xl font-bold text-primary">
            $4.27
          </p>
        </div>
        <div className="flex justify-between items-center mt-6">
          <div>
            <p className="font-bold text-lg">Total</p>
            <p className="text-neutral-green-200/50">
              / person
            </p>
          </div>
          <p className="text-3xl font-bold text-primary">
            $32.79
          </p>
        </div>
      </div>

      <button
        className="cursor-pointer bg-primary rounded py-2 w-full text-2xl text-neutral-green-900 font-bold mt-8"
        type="button">
        RESET
      </button>
    </section>
  )
}
