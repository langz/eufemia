import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Radio, Checkbox, Chip, Anchor, Button, TermDefinition } from '<eufemia checkout>/packages/dnb-eufemia/src/components'
import { P } from '<eufemia checkout>/packages/dnb-eufemia/src/elements'
const cases: Record<string, React.ReactNode> = {
  'radio': (<>
    <Radio label="Checked" checked readOnly value="a" />{' '}
    <Radio label="Medium" size="medium" checked readOnly value="b" />{' '}
    <Radio label="Large" size="large" checked readOnly value="c" />{' '}
    <Radio label="Unchecked" value="d" />
  </>),
  'checkbox': (<>
    <Checkbox label="Indeterminate" indeterminate />{' '}
    <Checkbox label="Large" size="large" indeterminate />{' '}
    <Checkbox label="Checked" checked readOnly />
  </>),
  'chip': (<>
    <Chip.Group label="Radio chips" value="a">
      <Chip variant="radio" value="a">Selected</Chip>
      <Chip variant="radio" value="b">Option</Chip>
    </Chip.Group>
    <div style={{ height: 8 }} />
    <Chip variant="addable">Add filter</Chip>{' '}
    <Chip variant="addable" size="large">Add filter</Chip>
  </>),
  'anchor': (<P>Read more in <Anchor href="#x">the user guide for this feature</Anchor> today.</P>),
  'button': (<Button variant="tertiary" text="Tertiary button" />),
  'termdef': (<P>Some <TermDefinition content="An explanation">unusual words</TermDefinition> in text.</P>),
}
const out: Record<string, string> = {}
for (const [k, v] of Object.entries(cases)) out[k] = renderToStaticMarkup(<>{v}</>)
require('fs').writeFileSync(process.env.OUT || 'markup.json', JSON.stringify(out))
