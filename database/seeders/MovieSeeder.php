<?php

namespace Database\Seeders;

use App\Models\Movie;
use Illuminate\Database\Seeder;

class MovieSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $movies = [
            [
                'title' => 'The Shawshank Redemption',
                'overview' => 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
                'poster_path' => '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
                'release_date' => '1994-09-23',
                'vote_average' => 8.7,
            ],
            [
                'title' => 'The Godfather',
                'overview' => 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
                'poster_path' => '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
                'release_date' => '1972-03-14',
                'vote_average' => 8.7,
            ],
            [
                'title' => 'The Dark Knight',
                'overview' => 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
                'poster_path' => '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
                'release_date' => '2008-07-18',
                'vote_average' => 8.5,
            ],
            [
                'title' => 'Inception',
                'overview' => 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
                'poster_path' => '/9gk7adHYeDvHkCSEqAvQNLV5Ber.jpg',
                'release_date' => '2010-07-16',
                'vote_average' => 8.4,
            ],
            [
                'title' => 'Interstellar',
                'overview' => 'The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.',
                'poster_path' => '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
                'release_date' => '2014-11-07',
                'vote_average' => 8.4,
            ],
            [
                'title' => 'The Matrix',
                'overview' => 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
                'poster_path' => '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
                'release_date' => '1999-03-31',
                'vote_average' => 8.2,
            ],
            [
                'title' => 'Pulp Fiction',
                'overview' => 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
                'poster_path' => '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
                'release_date' => '1994-10-14',
                'vote_average' => 8.5,
            ],
            [
                'title' => 'Forrest Gump',
                'overview' => 'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do.',
                'poster_path' => '/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
                'release_date' => '1994-07-06',
                'vote_average' => 8.5,
            ],
            [
                'title' => 'Fight Club',
                'overview' => 'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much, much more.',
                'poster_path' => '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
                'release_date' => '1999-10-15',
                'vote_average' => 8.4,
            ],
            [
                'title' => 'Gladiator',
                'overview' => 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
                'poster_path' => '/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
                'release_date' => '2000-05-05',
                'vote_average' => 8.2,
            ],
        ];

        foreach ($movies as $movie) {
            Movie::create($movie);
        }
    }
}

