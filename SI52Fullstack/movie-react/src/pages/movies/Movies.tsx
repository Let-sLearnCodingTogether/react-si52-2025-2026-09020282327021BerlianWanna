import { NavLink } from "react-router";
import { useCallback, useEffect, useState } from "react";
import ApiClient from "../../utils/ApiClient";

interface Movie {
    _id : string,
    judul : string,
    tahunRilis : number,
    sutradara : string,
    createAdt : string,
    updateAt : string

}
function Movies() {
    const [movies, setMovies] = useState<Movie[]>([])

    const fetchMovies = useCallback(async () => {
        const responese = await ApiClient.get("/movies")

        if(responese.status == 200){
            setMovies(responese.data.data)
        }
    }, [])
    useEffect(() => {
        fetchMovies()
    }, [fetchMovies])

    return <div className="container mx-auto">
        <div className="d-flex justify-content-between mb-3">
            <h2>Movie Page</h2>
            <NavLink to="/add-movie" className="btn btn-primary">Add movie</NavLink>
        </div>
    </div>
}

export default Movies;
