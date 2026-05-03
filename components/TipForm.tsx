'use client'
import Image from 'next/image'
import { useState } from 'react'
import dollarSign from '@/public/images/icon-dollar.svg'
import peopleSign from '@/public/images/icon-person.svg'

const TIP_CHOICES = [5, 10, 15, 25, 50]

export default function TipForm() {
  const [billAmount, setBillAmount] = useState<string>('')
  const [tip, setTip] = useState(0)

  return (
    <form
      className="w-full"
      action="">
      <label
        className="block mt-4 font-bold text-neutral-green-900"
        htmlFor="bill">
        Bill
      </label>
      <div className="relative">
        <span className="absolute top-6 left-4">
          <Image
            width={16}
            height={16}
            src={dollarSign}
            alt="dollar sign"
          />
        </span>
        <input
          value={billAmount}
          onChange={e => setBillAmount(e.target.value)}
          className="bg-neutral-green-200/50 h-14 w-full rounded mt-2 p-2 text-right font-bold text-xl"
          type="text"
          id="bill"
        />
      </div>

      <fieldset className="mt-4">
        <legend className="font-bold text-neutral-green-900">
          Select tip %
        </legend>
        <ul className="grid grid-cols-2 gap-4 mt-2">
          {TIP_CHOICES.map(choice => (
            <li key={choice}>
              <label className="has-checked:bg-primary has-checked:text-neutral-green-900 px-4 py-2 w-full block cursor-pointer bg-neutral-green-900 text-center text-white font-bold text-2xl rounded">
                <input
                  type="radio"
                  name="tip"
                  value={choice}
                  className="sr-only"
                />
                {`${choice} %`}
              </label>
            </li>
          ))}
          <li>
            <label className="has-checked:bg-primary has-checked:text-white px-4 py-2 w-full block cursor-pointer bg-neutral-green-200/50 text-center text-neutral-green-900 font-bold text-2xl rounded">
              <input
                type="radio"
                name="tip"
                value="custom"
                className="sr-only"
              />
              Custom
            </label>
          </li>
        </ul>
      </fieldset>

      <label
        className="block mt-4 font-bold text-neutral-green-900"
        htmlFor="people">
        Number of People
      </label>
      <div className="relative">
        <span className="absolute top-6 left-4">
          <Image
            src={peopleSign}
            width={16}
            height={16}
            alt="person sign"
          />
        </span>
        <input
          className="bg-neutral-green-200/50 h-14 w-full rounded mt-2 p-2 text-right font-bold text-xl"
          type="text"
          id="people"
        />
      </div>
    </form>
  )
}
