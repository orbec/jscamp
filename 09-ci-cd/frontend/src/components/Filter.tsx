import type { FilterProps, Option } from '../types'

function Filter ({ filterId, defaultDisplay, options }: FilterProps) {
  return (
    <select name={filterId} id={filterId}>
      <option value=''>{defaultDisplay}</option>
      {options?.map((option: Option) => {
        return (
          <option key={option.value} value={option.value}>
            {option.name}
          </option>
        )
      })}
    </select>
  )
}

export default Filter
