import React from "react";
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "black",
        borderBottom: "1px solid #ddd",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <Link to='/netflixHome'
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          color: "white",
          textDecoration: "none",
          marginRight: "30px"
        }}
      >
        Navbar
      </Link>
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          margin: 0,
          padding: 0
        }}
      >
        <li style={{ marginRight: "20px" }}>
          <Link
            to="/netflixHome"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Home
          </Link>
        </li>

        <li style={{ marginRight: "20px" }}>
          <Link
            to="/netflixShows"
            style={{
             color: "white",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Shows
          </Link>
        </li>

        <li style={{ marginRight: "20px" }}>
          <Link
            to="/netflixMovies"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Movies
          </Link>
        </li>
        <li style={{ marginRight: "20px" }}>
          <Link to='/netflixSports'
          style={{
         color: "white",
              textDecoration: "none",
              fontWeight: "bold"
          }}>
            Sports
          </Link>
        </li>
            <li style={{ marginRight: "20px" }}>
          <Link 
          to='/netflixKids'
          style={{
         color: "white",
              textDecoration: "none",
              fontWeight: "bold"
          }}>
           Kids
          </Link>
        </li>
                <li style={{ marginRight: "20px" }}>
          <Link to='/netflixSerial'
          style={{
         color: "white",
              textDecoration: "none",
              fontWeight: "bold"
          }}>
           Serials
          </Link>
        </li>
          <li style={{ marginRight: "20px" }}>
          <Link to='/teamName'
          style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold"
          }}>
           Team
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
