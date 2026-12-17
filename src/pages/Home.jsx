import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Recipecard from '../components/Recipecard';
import { Form } from 'react-router';

function Home() {
  const [recipes, setRecipe] = useState([]);
  const [skipcount, setSkipcount] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchquery,setSearchquery]=useState("");
  async function fetchrecipe() {
    try {
      let url=`https://dummyjson.com/recipes?limit=6&skip=${skipcount}`;
      if(searchquery){
        url=`https://dummyjson.com/recipes/search?q=${searchquery}&limit=6&skip=${skipcount}`;
      }
      const { data } = await axios.get(url);
      setLoading(false);
      setTotal(data.total);
      setRecipe((prev) => {
        return skipcount? [...prev, ...data.recipes]: data.recipes;
      });
    }
    catch (error) {
      console.error("Failed to fetch recipes:", error);
    }
  }
  function handlequery(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const query = form.get("query").trim();
    if (query) {
      setSearchquery(query);
    }
    else{
      setSearchquery("");
      return;
    }
  }
  useEffect(() => {
    fetchrecipe();
  }, [skipcount,searchquery]);
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      { }
      { }
      <form onSubmit={handlequery} className="flex gap-2 max-w-md mx-auto mb-8">
        <input
          type="text"
          name='query'
          placeholder="Search recipes..."
          className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
        />
        <button type="submit" className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium">
          Search
        </button>
      </form>

      { }
      { }
      { }
      { }
      {loading && <p className="text-center py-6 text-muted">Loading...</p>}
      {!loading && recipes.length===0 && <p className='text-center'>product not found related to this query</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => {
          return <Recipecard key={recipe.id} recipe={recipe} />
        })}
      </div>

      { }
      {recipes.length < total && <div className="text-center mt-8">
        <button
          type="button"
          className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium" onClick={(e) => { setSkipcount(skipcount + 6) }}
        >
          Load More
        </button>
      </div>}

      { }
      { }
      { }
      { }
      { }
    </main>
  );
}

export default Home