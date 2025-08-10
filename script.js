//Writing the logic for the page.

//Making some selections that will be necessary.
const form_user = document.querySelector('form') // form selection
const movie_name = document.querySelector('#movie_name');
const movie_genre = document.querySelector('#movie_genre');
const movie_year = document.querySelector('#movie_year');
const add_button = document.querySelector('#add_button');
const table_movies = document.querySelector('#table_movies');



//message displaying section
const result_message = document.querySelector('#result_message');

//Also now finally selecting the form too that is the main thing


//Now writing down the core logic of the program.
form_user.addEventListener(
    'submit' , function(event){
        event.preventDefault();  //preventing the form from requesting the server.

        //Now that we have saved the request to reach the server we will gather all the values and also clearing all the fields too .


        const name = movie_name.value;
        const genre = movie_genre.value;
        const year = parseInt(movie_year.value); //since year needs to be integer.

        //Now running some checks on the values so gathered.


        if(name === ''){
            result_message.innerHTML = `<h3 style = "background-color:black;color:red;">Please enter a valid movie name.</h3>`
        }

        else if (isNaN(year)){
               result_message.innerHTML = `<h3 style = "background-color:black;color:red;">Please enter a valid year.</h3>`   
        }
        else if (year <=1900 || year > 2025){
              result_message.innerHTML = `<h3 style = "background-color:black;color:red;">Please enter a valid year.</h3>`  
        }

        //Also if the choice fields has been left empty.
        else if (!genre){
            result_message.innerHTML = `<h3 style = "background-color:black;color:red;">Please select a genre too!</h3>` 
        }

        //If all the checks have been passed then we need to proceeed further.
        else {
            
            //After adding the values inside the row and forming the structure of the row we need to actually pass this row into the tabe sort of like we need to append it .
            const table_row = document.createElement('tr');
        
            table_row.innerHTML = `<td>${name}</td><td>${genre}</td><td>${year}</td>`;

            table_movies.appendChild(table_row);

            result_message.innerHTML = `<h3 style = "background-color:black;color:yellowgreen;">🔥${name} has been added!</h3>`;

            //Now clearing all the fields for the new entry once it is successful!

            movie_name.value = '';
            movie_genre.value = '';
            movie_year.value = '';


        }


    }
);