import type { ReactNode } from 'react'
import { Link } from 'react-router'
import Ask from '../components/Ask'
import { suggestUrl } from '../lib/github'
import { useTitle } from '../lib/useTitle'

const ROW = 'border-t border-line pt-[18px] pb-5 text-[clamp(19px,1.6vw,23px)] leading-[1.4]'

function Part({ title, action, children }: { title: string; action: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-[clamp(56px,6vw,88px)] grid gap-x-12 gap-y-6 border-t border-ink pt-6 desk:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <div className="flex flex-col items-start gap-5">
        <h2 className="heading">{title}</h2>
        {action}
      </div>
      <div className="max-w-[46em]">{children}</div>
    </section>
  )
}

export default function Contribute() {
  useTitle('Add or fix a recipe')
  return (
    <div className="pt-[clamp(20px,4vw,56px)] pb-[clamp(64px,7vw,104px)]">
      <Ask question="Paano mo niluluto?" answer="How do you cook it?" className="text-[clamp(38px,8.6vw,128px)]" />
      <p className="mt-[clamp(24px,3vw,40px)] max-w-[52ch] text-[20px] text-grey">Every recipe here can be corrected, and every change is kept in its history. You need a free GitHub account. We read each change before it goes live.</p>
      <Part title="Fix a recipe" action={<Link to="/recipes" className="btn btn-dark">Find the recipe</Link>}>
        <ol>
          {[
            <>Open the recipe and choose <b className="font-semibold">Edit this recipe</b> near the bottom.</>,
            <>Change the words between the quotation marks. Each ingredient and each step is one line.</>,
            <>Choose <b className="font-semibold">Commit changes</b> or <b className="font-semibold">Propose changes</b>, say in a few words what you changed, and follow GitHub’s steps to send it.</>,
          ].map((text, i) => (
            <li key={i} className={`grid grid-cols-[clamp(36px,4vw,56px)_minmax(0,1fr)] ${ROW}`}><span aria-hidden="true" className="text-grey">{i + 1}</span><span>{text}</span></li>
          ))}
        </ol>
        <p className="border-t border-line pt-[18px] text-grey">Would you rather just tell us? Choose Report a mistake in the same place.</p>
      </Part>
      <Part title="Add a dish" action={<a href={suggestUrl} className="btn btn-dark">Suggest a dish</a>}>
        <ul>
          <li className={ROW}>Send us the ingredients and steps, and tell us where the recipe is from. Your lola’s is the best answer.</li>
          <li className={ROW}>Use your own words. Please don’t copy the steps from a blog or a cookbook.</li>
          <li className={ROW}>Send only photos you took yourself, or ones with a free licence.</li>
        </ul>
      </Part>
    </div>
  )
}
