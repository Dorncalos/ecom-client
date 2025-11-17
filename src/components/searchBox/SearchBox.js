import { useState } from 'react'
import './SearchBox.scss'
import { useGlobalContext } from '../../context'

const SearchBox = () => {
  const {setSearchTerm} = useGlobalContext()
  const [text, setText] = useState('')

  const handleChange = (e) => {
    setText(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text){
      setSearchTerm(text)
    }
  }
  return (
       <form role="search" onSubmit={handleSubmit}>
          <input 
            type="search" 
            placeholder="What are you looking for?" 
            aria-label="Search"
            value={text}
            onChange={handleChange}
          />
          <button type="submit">Search</button>
       </form>
  )
}

export default SearchBox
