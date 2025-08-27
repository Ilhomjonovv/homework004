import Header from './components/header/Header'
import Products from './components/products/Products'
import Maqola from './components/maqola/Maqola'
import Maxsulot from './components/maxsulot/Maxsulot'
import User from './components/users/User'

const App = () => {

  return (
    <div>
      <Header/>
      <User/>
      <Maxsulot/>
      <Maqola/>
      <Products/>
    </div>
  )
}

export default App