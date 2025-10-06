import React from 'react';

function About() {              
    return (        
        <section>
            <h2>About Me</h2>
            {/*three blog with title*/}
            <article>
                <h3>Blog Title 1</h3>
                <p>Summary of blog post 1.</p>
            </article>
            <article>
                <h3>Blog Title 2</h3>
                <p>Summary of blog post 2.</p>
            </article>
            <article>
                <h3>Blog Title 3</h3>
                <p>Summary of blog post 3.</p>
            </article>

            <p>This is the about section of my website.</p>
        </section>    
    ); 
}

export default About;
