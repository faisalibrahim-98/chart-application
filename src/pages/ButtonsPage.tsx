import Button from '../ui_components/Button'
import { VisualState } from '../interfaces'
import ShareIcon from '../assets/icon.svg'
import './ButtonsPage.css'

/**
 * Buttons showcase page that renders all visual states, sizes, variants,
 * and icon configurations of the Button component.
 *
 * Acts as a component-library style reference, allowing developers and
 * designers to view and verify button behavior across different states
 * such as default, hover, active, focus, and disabled.
 *
 * @component
 */

const ButtonsPage = () => {
  const states = ['default', 'hover', 'active', 'focus', 'disabled'] as VisualState[]

  return (
    <div className="bp-wrapper">
      <h1 className="bp-title">Regular Buttons - Primary</h1>

      {states.map((value) => (
        <div key={`${value}+2`} className="bp-row">
          <p className="bp-label">{value}</p>
          <Button state={value}>Primary Button</Button>
          <Button state={value} icon={ShareIcon}>
            Primary Button
          </Button>
          <Button state={value} icon={ShareIcon} iconPosition="before">
            Primary Button
          </Button>
          <Button state={value} icon={ShareIcon} iconPosition="only"></Button>
        </div>
      ))}

      <h1 className="bp-title">Large Buttons - Primary</h1>

      {states.map((value) => (
        <div key={`${value}+3`} className="bp-row">
          <p className="bp-label">{value}</p>
          <Button state={value} size="large">
            Primary Button
          </Button>
          <Button state={value} icon={ShareIcon} size="large">
            Primary Button
          </Button>
          <Button state={value} icon={ShareIcon} iconPosition="before" size="large">
            Primary Button
          </Button>
          <Button state={value} icon={ShareIcon} iconPosition="only" size="large"></Button>
        </div>
      ))}

      <h1 className="bp-title">Regular Buttons - Secondary</h1>

      {states.map((value) => (
        <div key={`${value}+4`} className="bp-row">
          <p className="bp-label">{value}</p>
          <Button variant="secondary" state={value}>
            Primary Button
          </Button>
          <Button variant="secondary" state={value} icon={ShareIcon}>
            Primary Button
          </Button>
          <Button variant="secondary" state={value} icon={ShareIcon} iconPosition="before">
            Primary Button
          </Button>
          <Button variant="secondary" state={value} icon={ShareIcon} iconPosition="only"></Button>
        </div>
      ))}

      <h1 className="bp-title">Large Buttons - Secondary</h1>

      {states.map((value) => (
        <div key={`${value}+5`} className="bp-row">
          <p className="bp-label">{value}</p>
          <Button variant="secondary" state={value} size="large">
            Primary Button
          </Button>
          <Button variant="secondary" state={value} icon={ShareIcon} size="large">
            Primary Button
          </Button>
          <Button
            variant="secondary"
            state={value}
            icon={ShareIcon}
            iconPosition="before"
            size="large">
            Primary Button
          </Button>
          <Button
            variant="secondary"
            state={value}
            icon={ShareIcon}
            iconPosition="only"
            size="large"></Button>
        </div>
      ))}

      <h1 className="bp-title">Text Buttons</h1>

      {states.map((value) => (
        <div key={`${value}+6`} className="bp-row">
          <p className="bp-label">{value}</p>
          <Button variant="text" state={value}>
            Text Button
          </Button>
          <Button variant="text" state={value} icon={ShareIcon}>
            Text Button
          </Button>
          <Button variant="text" state={value} icon={ShareIcon} iconPosition="before">
            Text Button
          </Button>
          <Button variant="text" state={value} icon={ShareIcon} iconPosition="only"></Button>
        </div>
      ))}

      <h1 className="bp-title">No background</h1>

      {states.map((value) => (
        <div key={`${value}+7`} className="bp-row">
          <p className="bp-label">{value}</p>
          <Button state={value} icon={ShareIcon} iconPosition="only" noBackground={true}></Button>
        </div>
      ))}

      <h1 className="bp-title">Selected - Secondary</h1>

      <div className="bp-row">
        <Button state="selected">Secondary Button</Button>
      </div>

      <h1 className="bp-title">Selected - Secondary - Large</h1>

      <div className="bp-row">
        <Button state="selected" size="large">
          Secondary Button
        </Button>
      </div>
    </div>
  )
}

export default ButtonsPage
