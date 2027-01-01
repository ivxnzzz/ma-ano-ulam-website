import { Link } from 'react-router'
import Nav from '../components/Nav'
import { suggestUrl } from '../lib/github'
import { useTitle } from '../lib/useTitle'

export default function Contribute() {
  useTitle('Add or fix a recipe')
  return (
    <div className="tone-orange">
      <Nav />
      <div className="px-gutter pt-6 pb-24">
        <h1 className="max-w-[1200px] text-[clamp(50px,9vw,132px)] leading-[.94] tracking-[-.015em]">Paano mo niluluto?</h1>
        <p className="mt-7 max-w-[56ch] text-[20px] font-medium">How do you cook it? Every recipe here can be corrected, and every change is kept in its history. You need a free GitHub account. We read each change before it goes live.</p>
        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <section>
            <h2 className="text-[40px]">Fix a recipe</h2>
            <ol className="mt-5 grid max-w-[60ch] list-decimal gap-3 pl-6">
              <li>Open the recipe and choose <b>Edit this recipe</b> near the bottom.</li>
              <li>Change the words between the quotation marks. Each ingredient and each step is one line.</li>
              <li>Choose <b>Commit changes</b> or <b>Propose changes</b>, say in a few words what you changed, and follow GitHub’s steps to send it.</li>
            </ol>
            <p className="mt-5 max-w-[60ch]">Would you rather just tell us? Choose <b>Report a mistake</b> in the same place.</p>
            <Link to="/recipes" className="pill pill-dark mt-7">Find the recipe</Link>
          </section>
          <section>
            <h2 className="text-[40px]">Add a dish</h2>
            <p className="mt-5 max-w-[60ch]">Send us the ingredients and steps, and tell us where the recipe is from. Your lola’s is the best answer.</p>
            <ul className="mt-4 grid max-w-[60ch] list-disc gap-3 pl-5">
              <li>Use your own words. Please don’t copy the steps from a blog or a cookbook.</li>
              <li>Send only photos you took yourself, or ones with a free licence.</li>
            </ul>
            <a href={suggestUrl} className="pill pill-dark mt-7">Suggest a dish</a>
          </section>
        </div>
      </div>
    </div>
  )
}
