import { ButtonSize, ButtonVariant, IconPosition, VisualState } from '../interfaces'
import './Button.css'

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: string
  iconPosition?: IconPosition
  noBackground?: boolean
  selected?: boolean
  disabled?: boolean
  state?: VisualState
}

/**
 * Button component that renders a styled HTML button with support for
 * variants, sizes, icons, and visual states via data attributes.
 *
 * @component
 * @param {ButtonProps} props - Props used to configure the button.
 * @param {'primary'|'secondary'|'tertiary'} [props.variant='primary'] - Visual style variant of the button.
 * @param {'small'|'regular'|'large'} [props.size='regular'] - Size of the button.
 * @param {string} [props.icon] - Optional icon to render inside the button.
 * @param {'before'|'after'|'only'} [props.iconPosition] - Position of the icon relative to the label.
 * @param {boolean} [props.noBackground=false] - Whether the button should render without a background.
 * @param {boolean} [props.selected=false] - Whether the button is in a selected state.
 * @param {'default'|'hover'|'active'|'disabled'} [props.state] - Visual state of the button.
 * @param {string} [props.className] - Additional class names to apply to the button.
 * @param {React.ReactNode} props.children - Button label content.
 * @param {'button'|'submit'|'reset'} [props.type='button'] - Native button type attribute.
 */
const Button = ({
  variant = 'primary',
  size = 'regular',
  icon,
  iconPosition = icon ? 'after' : 'before',
  noBackground = false,
  selected = false,
  state,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) => {
  const iconOnly = iconPosition === 'only'

  const content = iconOnly ? (
    icon ? (
      <img className="btn-icon" src={icon} alt="icon" />
    ) : null
  ) : (
    <>
      {icon && iconPosition === 'before' ? (
        <img className="btn-icon btn-icon-left" src={icon} alt="icon" />
      ) : null}
      <p className="btn-label">{children}</p>
      {icon && iconPosition === 'after' ? (
        <img className="btn-icon btn-icon-right" src={icon} alt="icon" />
      ) : null}
    </>
  )

  const isDisabled = state === 'disabled'

  return (
    <button
      {...props}
      type={type}
      disabled={isDisabled}
      className={`btn ${className ?? ''}`}
      data-variant={variant}
      data-size={size}
      data-no-bg={noBackground ? 'true' : 'false'}
      data-selected={selected ? 'true' : 'false'}
      data-icon-only={iconOnly ? 'true' : 'false'}
      data-state={state ?? 'default'}>
      {content}
    </button>
  )
}

export default Button
