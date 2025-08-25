const Footer = () => {
const date = new Date()


  return (
    <div className="bg-gray-800 text-white py-4 text-center mt-auto">
        <p>copyright <span>{date.getFullYear()}</span></p>
    </div>
  )
}

export default Footer