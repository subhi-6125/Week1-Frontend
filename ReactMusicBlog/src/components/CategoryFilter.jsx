
function CategoryFilter({ selectedCategory, onCategoryChange }) {
  const categories = [
    'All',
    'Artist Stories',
    'Music Discoveries',
    'Music Reviews'
  ]

  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category}
          className={selectedCategory === category ? 'active' : ''}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
