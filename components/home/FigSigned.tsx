import { VerifyTerminal } from '@/components/home/VerifyTerminal'
import { SIGNED_BUNDLE } from '@/content/facts'
import { Container, Section, SpecTable, Statement } from '@/components/site/primitives'
import { Reveal } from '@/components/site/Reveal'

export function FigSigned() {
  return (
    <Section id="signed" tone="canvas" className="md:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 [&>*]:min-w-0">
          <Reveal className="lg:col-span-5">
            <Statement lead="A result you can hand over." rest="It verifies on a machine that has never had Kepler and has no network." />
            <p className="mt-6 text-body">
              A finished comparison writes a signed bundle: the claim, the pins it rests on, and a digest for every file it names. {SIGNED_BUNDLE.pinsRule} A bundle that exists is a bundle that recorded its evidence.
            </p>
            <SpecTable
              className="mt-10"
              caption="What a signed bundle holds"
              rows={[
                { label: 'Claim', value: 'The verdict and both intervals' },
                { label: 'Pins', value: `${SIGNED_BUNDLE.pins} required` },
                { label: 'Digest', value: 'One per file, and a root' },
                { label: 'Verifier', value: <code className="font-mono text-[13px]">kepler-verify</code> },
                { label: 'Needs', value: 'Node. No Kepler, no network' },
              ]}
            />
          </Reveal>

          <div className="lg:col-span-7">
            <VerifyTerminal className="lg:mt-2" />

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-[15px]">What it proves</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-body">
                  {SIGNED_BUNDLE.proves.map((p) => <li key={p} className="border-t border-hairline pt-2">{p}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-[15px]">What it does not</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-mute">
                  {SIGNED_BUNDLE.doesNotProve.map((p) => <li key={p} className="border-t border-hairline pt-2">{p}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
