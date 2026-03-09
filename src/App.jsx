import { useState } from 'react'
import './App.css'
import Layout from './Layout/layout'
import linksData from './data/links.json';
import Categories from './components/Category';
import Sidebar from './components/Sidebar';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter data based on search input
  const filteredData = linksData.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.items.length > 0);

  return (
    <Layout searchQuery={searchQuery} setSearchQuery={setSearchQuery}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Categories (approx 60%) */}
        <div className="lg:col-span-9">
          <Categories data={filteredData} />
        </div>

        {/* Right Side: Sidebar (approx 40%) */}
        <div className="lg:col-span-3">
          <Sidebar />
        </div>
      </div>
    </Layout>
  );
}

export default App
