function Filter ({ filterId, defaultDisplay, options }) {
  return (
    <select name={filterId} id={filterId}>
      <option value=''>{defaultDisplay}</option>
      {options?.map(option => {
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
